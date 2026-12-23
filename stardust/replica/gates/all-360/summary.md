# Published-origin gate — all deployed pages, 360px

2026-12-22T21:04:26.666Z · **4 PASS / 1 FAIL / 0 error of 5** (+1 documented override → 5 delivered)

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance) AND content MISSING + HIDDEN links/headings = 0

Calibration — pixel-only verdict (criteria 1+2): **5 PASS**; full verdict (1–4): **4 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0, units 1; content n/a (origin not probed) 0; pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/working-with-us` | working-with-us | - | stitch-live | chrome | 0.02 [0.06] | - | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (5 families checked) | PASS | - |
| `/living-in-dubai` | living-in-dubai | - | stitch-live | chrome | 0.1 [0.1] | - | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (4 families checked) | PASS | - |
| `/` | index | - | stitch-live | chrome | 0.64 (1.66) [3.81] | 5 step(s), 5px (bound 55) | 1 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (6 families checked) | PASS (masked 76 rows: self-varying rows of the frozen reference (noise floor 0.06%)) | - |
| `/airline-airport-operations` | airline-airport-operations | - | stitch-live | chrome | 1.98 [3.47] | - | 0 | 0 | MISSING 0 / HIDDEN 0 | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/cabin-crew` | cabin-crew | - | stitch-live | chrome | 0.12 (2.82) [12.59] | 2 step(s), 2px (bound 278) | 2 | 0 | MISSING 0 / HIDDEN 0 | off 1 hidden 0 missing 0 (5 families checked) | FAIL (elements) → PASS: units: the only off rows are training-card body texts the source wraps in an inline <span> inside its <p> (Induction, GMT): the source measures the inline span box, the build the block <p> (DA drops the bare span) - same text, same line count, offsets 3-4px top / 7-9px height; every other unit row (events 109, training 7, grow 5, pay 6, FAQ 5) is on position. Pixel, height, clip, content all pass unwaived. | units off 1 hidden 0 missing 0 |
