# Published-origin gate — all deployed pages, 1440px

2026-12-22T21:01:19.727Z · **4 PASS / 1 FAIL / 0 error of 5** (+1 documented override → 5 delivered)

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance) AND content MISSING + HIDDEN links/headings = 0

Calibration — pixel-only verdict (criteria 1+2): **5 PASS**; full verdict (1–4): **4 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0, units 1; content n/a (origin not probed) 0; pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/working-with-us` | working-with-us | - | stitch-live | chrome | 0.06 [0.61] | - | 1 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (5 families checked) | PASS | - |
| `/airline-airport-operations` | airline-airport-operations | - | stitch-live | chrome | 0.23 (0.24) [3.68] | 2 step(s), 2px (bound 35) | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/living-in-dubai` | living-in-dubai | - | stitch-live | chrome | 0.39 (0.4) [1.21] | 2 step(s), 2px (bound 63) | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (4 families checked) | PASS (masked 36 rows: self-varying rows of the frozen reference (noise floor 0.01%)) | - |
| `/` | index | - | stitch-live | chrome | 0.56 (0.56) [2.95] | 2 step(s), 2px (bound 60) | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (6 families checked) | PASS (masked 96 rows: self-varying rows of the frozen reference (noise floor 0.11%)) | - |
| `/cabin-crew` | cabin-crew | - | stitch-live | chrome | 0.13 (0.86) [4.1] | 3 step(s), 6px (bound 260) | -4 | 0 | MISSING 0 / HIDDEN 0 | off 2 hidden 0 missing 0 (5 families checked) | FAIL (elements) → PASS: units: the only off rows are training-card body texts the source wraps in an inline <span> inside its <p> (Induction, GMT): the source measures the inline span box, the build the block <p> (DA drops the bare span) - same text, same line count, offsets 3-4px top / 7-9px height; every other unit row (events 109, training 7, grow 5, pay 6, FAQ 5) is on position. Pixel, height, clip, content all pass unwaived. | units off 2 hidden 0 missing 0 |
