---
"@miraiclip/renderer": minor
---

Export mixes get a master ceiling: a stateless soft knee from −3 to −1 dBFS on the summed audio, so overlapping clips (music under effects under a voice) can't clip the encoded file. Samples under the knee are untouched, and it's per sample, so chunked exports match. `mixCompositionAudio({ ceiling: false })` turns it off; `applyMasterCeiling` is exported.
