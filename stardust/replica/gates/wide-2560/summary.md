# Wide report — all deployed pages (a report, not a delivery criterion), 2560px

2026-12-22T20:29:25.747Z · **2 PASS / 3 FAIL / 0 error of 5**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **5 PASS**; full verdict (1–4): **2 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0, units 3; content n/a (origin not probed) 0; pixel criterion met only thanks to alignment (unaligned % over the threshold): 0; over the threshold at this width: **0 of 5**.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/working-with-us` | working-with-us | - | stitch-live | chrome | 0.03 | - | 1 | 0 | n/a | off 0 hidden 0 missing 0 (5 families checked) | PASS | - |
| `/airline-airport-operations` | airline-airport-operations | - | stitch-live | chrome | 0.1 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/living-in-dubai` | living-in-dubai | - | stitch-live | chrome | 0.21 | - | 0 | 0 | n/a | off 1 hidden 0 missing 2 (4 families checked) | FAIL (elements) | units off 1 hidden 0 missing 2 |
| `/cabin-crew` | cabin-crew | - | stitch-live | chrome | 0.08 (0.48) | 3 step(s), 6px (bound 260) | -4 | 0 | n/a | off 4 hidden 0 missing 0 (5 families checked) | FAIL (elements) | units off 4 hidden 0 missing 0 |
| `/` | index | - | stitch-live | chrome | 2.34 | - | 0 | 0 | n/a | off 14 hidden 0 missing 0 (6 families checked) | FAIL (elements) (masked 116 rows: self-varying rows of the frozen reference (noise floor 0.12%)) | units off 14 hidden 0 missing 0 |
