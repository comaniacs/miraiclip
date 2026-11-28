/**
 * The export's master ceiling: a stateless soft knee on the summed mix, so clips that
 * overlap (music under effects under a voice) can't clip the encoded file.
 *
 * Below the knee nothing changes, so a mix that never gets loud is bit-identical. Above it,
 * a sample bends smoothly toward the ceiling (slope 1 at the knee, never past the ceiling).
 * It's per sample, with no envelope or lookahead, because the export mixes in chunks: the
 * same sample comes out the same whichever chunk it lands in.
 */

export interface MasterCeiling {
  /** Where bending starts, in dBFS. Default −3. */
  kneeDb?: number;
  /** What the output never exceeds, in dBFS. Default −1. */
  ceilingDb?: number;
}

const gain = (db: number) => 10 ** (db / 20);

/** Applies the ceiling in place; returns how many samples it bent. */
export function applyMasterCeiling(samples: Float32Array, options: MasterCeiling = {}): number {
  const ceiling = gain(Math.min(0, options.ceilingDb ?? -1));
  const knee = Math.min(gain(options.kneeDb ?? -3), ceiling * 0.999);
  const room = ceiling - knee;
  let bent = 0;
  for (let i = 0; i < samples.length; i++) {
    const x = samples[i] as number;
    const a = Math.abs(x);
    if (a <= knee) continue;
    const y = knee + room * Math.tanh((a - knee) / room);
    samples[i] = x < 0 ? -y : y;
    bent++;
  }
  return bent;
}
