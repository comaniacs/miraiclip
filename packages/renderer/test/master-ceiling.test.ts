import { describe, expect, it } from "vitest";
import { applyMasterCeiling } from "../src/export/master-ceiling.js";

const db = (x: number) => 20 * Math.log10(Math.abs(x));

describe("applyMasterCeiling (export mix)", () => {
  it("leaves a quiet mix bit-identical", () => {
    const x = Float32Array.from({ length: 4800 }, (_, i) => 0.6 * Math.sin(i / 7));
    const before = x.slice();
    expect(applyMasterCeiling(x)).toBe(0);
    expect(x).toEqual(before);
  });

  it("bends what's over the knee and never passes the ceiling, sign kept", () => {
    // Two full-scale clips summed: peaks near +6 dBFS.
    const x = Float32Array.from({ length: 4800 }, (_, i) => 2 * Math.sin(i / 7));
    const bent = applyMasterCeiling(x);
    expect(bent).toBeGreaterThan(0);
    const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    expect(db(peak)).toBeLessThanOrEqual(-1);
    expect(db(peak)).toBeGreaterThan(-1.2);
    expect(Math.sign(x[1100] as number)).toBe(Math.sign(Math.sin(1100 / 7)));
  });

  it("is smooth at the knee and monotonic above it", () => {
    const knee = 10 ** (-3 / 20);
    const at = (v: number) => {
      const a = Float32Array.of(v);
      applyMasterCeiling(a);
      return a[0] as number;
    };
    expect(at(knee)).toBeCloseTo(knee, 6);
    expect(at(knee + 1e-4) - at(knee)).toBeCloseTo(1e-4, 5);
    let last = 0;
    for (let v = knee; v < 4; v += 0.05) {
      const y = at(v);
      expect(y).toBeGreaterThanOrEqual(last);
      last = y;
    }
    expect(at(-3)).toBeCloseTo(-at(3), 6);
  });

  it("takes its knee and ceiling", () => {
    const x = Float32Array.of(1.5, -1.5, 0.4);
    applyMasterCeiling(x, { kneeDb: -12, ceilingDb: -6 });
    expect(db(x[0] as number)).toBeLessThanOrEqual(-6);
    expect(x[2]).toBeLessThan(0.4);
  });
});
