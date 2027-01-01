# Waves, mazes and bent light run on the NPU with no wrong values

> Working paper: the wave equation, 100 mazes and 1,600,000 light rays near a black hole, run on the NPU and checked value by value. 0 wrong, with every timing and every difference, slower ones included.

Source: https://covalentnpu.com/research-npu  
Publisher: Covalent (covalentnpu.com)

Rings from one drip, many overlapping rings, a flooded maze and light bent around a black hole, running into one another from left to right Computed live in your browser. Tap to start a ripple.

**One wave, thirty-two waves, a maze and the bending of light, computed on the NPU** From left to right: one drip, 32 drips, a maze filling from its gold center, and rings around a black hole. Every part is drawn from values the NPU computed. The color, the glow and the soft seams were added on a processor.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

December 29, 2026. Working paper, not peer reviewed.

## Abstract

We ran the equations behind four pictures on the NPU of an AI PC: one wave, 32 waves at once, 100 mazes, and light bending around a black hole. Every value was compared with the same whole-number calculation on a processor, and every maze with the exact shortest distances. No value was wrong: 0 of 1,638,400 heights in each of the two wave tests, 0 of 3,276,800 maze distances, and 0 of 4,800,000 checks on 1,600,000 light rays. What still differs from the textbook comes from the coarse sheet, the step size and rounding, and a processor shows the same differences. The NPU was not faster than the best processor time in any test we timed. Our first wave program was wrong at every point, because of a storage bug of our own, fixed the same day. These runs say nothing about how well Covalent's language models read.

## 1. Introduction

The [home page](https://covalentnpu.com/headlines)  tells the idea behind Covalent's models in pictures drawn from equations. This paper asks a plain question about those equations. Does the NPU compute them correctly?

The answer is not obvious. The NPU works here in whole numbers and in hundreds of small steps, and small errors can grow from step to step. So each prediction was written down before the first run, and each test was run at least twice.

## 2. Data and method

**One wave.**  The wave equation on a sheet of 128 by 256 points, for 400 steps, with one drip. Five separate runs.

**32 waves.**  The same wave equation with 32 drips at once, and then each drip alone. Five separate runs.

**Mazes.**  100 mazes of 128 by 256 points, each solved by one rule: every spot asks its neighbors how far they are from the start, takes the smallest answer and adds one step. Five separate runs. Then 3,200 small mazes, twice.

**Light near a black hole.**  First 32,768 light rays in five runs, then 1,600,000 rays in two runs, enough for the picture here. Each ray was followed with the rule below, where u is one over the distance from the hole. The equation and the look of the picture are known from earlier work [1].

u″ = 1.5u² − u

**What wrong means.**  Wrong means different. Every value was compared with the same whole-number calculation on a processor. For mazes, it was compared with the exact shortest distance. A second comparison, with a finer calculation in ordinary decimal numbers, shows how close the answers come to the equation itself.

**Times.**  All runs were on December 29, 2026, on the NPU of one AI PC. Times are medians for one call, without loading the input or reading the answer back. The processor's times are from the same PC, and its wave and light-ray times use ordinary decimal numbers.

Straight blue and gold stripes arriving from the left, wrapping around a black disc and meeting behind it

Finding

0 wrong of 1,600,000 light rays bent around a black hole on the NPU.

Checked against the same whole-number calculation on a processor. The NPU was not faster than the best processor time.

**The deflection of parallel light by a black hole.**  Light arrives from the left in straight, even stripes. The black hole bends it, and stripes from above and below meet behind the hole. Drawn on another computer from the equation in this paper.

## 3. Results

### 3.1 Wrong values

Every value matched (Table 1). All 3,200 small mazes were exact too, so the true failure rate for mazes like these is below 0.1%, with 95% confidence.

**Table 1.**  Values that differed from the check, and the largest gap from a double precision or finer calculation.

| Test | Checked | Wrong | Largest gap |
|---|---|---|---|
| One wave, 50 moments | 1,638,400 | 0 | 0.0043% of the peak |
| 32 waves, 50 moments | 1,638,400 | 0 | 0.045% of the peak |
| 100 mazes | 3,276,800 | 0 | none, exact |
| Light, 32,768 rays | 32,768 | 0 | 0.0016 hole radii at the first meeting, rings 3 to 17 |
| Light, 1,600,000 rays at three meetings with the rings | 4,800,000 | 0 | 0.0024 hole radii at the first meeting, 0.058 at the second, 2.21 at the third |

**Figure 1.**  One drip.

Rings spreading from one drip, drawn from values the NPU computed

**Numerical solution of the wave equation for one oscillating source** Drawn from the values the NPU computed, Dec 29, 2026.

**Figure 2.**  32 drips at once.

Many overlapping rings, drawn from values the NPU computed

**Numerical solution of the wave equation for thirty-two oscillating sources** Drawn from the values the NPU computed, Dec 29, 2026.

**Figure 3.**  One of the 100 mazes. Each band is one equal stretch of distance from the gold start.

A maze flooded from a gold center, drawn from distances the NPU computed

**Shortest-path distances through a maze** Drawn from the values the NPU computed, Dec 29, 2026.

**Figure 4.**  Rings around a black hole, from 1,600,000 rays.

Ripple rings bent around a black disc, drawn from light rays the NPU computed

**The trajectories of light near the edge of a black hole** Drawn from the values the NPU computed, Dec 29, 2026.

### 3.2 Regression

Table 2 compares the NPU's values with the finer calculation as a straight-line fit. Section 4.3 says what such a fit can and cannot show.

**Table 2.**  NPU values against double precision or a finer calculation.

| Test | R² | p |
|---|---|---|
| One wave | above 0.99999999 | below 1e‑300 |
| 32 waves | above 0.9999998 | below 1e‑300 |
| Light, 449,956 rays, slope 0.9999975 | 0.999999994 | below 1e‑300 |

### 3.3 The constants, worked out backwards

If the NPU follows an equation, its answers should give the equation's constant back.

**Light.**  The 1.5 in the equation, recovered only from where 11,502 NPU rays landed, comes out at 1.49999. With the hole removed, it comes out at −0.00001, where 0 is exact. The constant was then set to nine values from 0.375 to 2.4, with 32,768 rays each. The NPU recovered each one within 0.000017 (p = 6e-41 for the nine points). We chose the nine strengths; they are not measurements of nature.

**Waves.**  The wave speed built in was 0.5 squares per step. The NPU's rings fit 0.4975. Theory predicts 0.4976 for a sheet this coarse. With the sheet's own speed for every wavelength, the gap from the textbook falls from 5.5% to 0.08%.

### 3.4 Time

The NPU was not faster than the best processor time in any test we timed (Table 3). For mazes, the best ordinary method on one processor core is about 40 times faster.

**Table 3.**  Median time for one call, in ms. Lower is better.

| Test | NPU | One core | More threads |
|---|---|---|---|
| One wave, 400 steps | 3.35 | 4.16 | 1.72 on four |
| One maze | 14.8 | 0.37 | not timed |
| 32,768 light rays | 1.21 | 0.93 | 0.21 on 16 |

## 4. Discussion

### 4.1 What was different

**One wave.**  On even water, one drip is 5.5% away from the textbook formula. The processor shows the same gap, so it comes from the sheet, not the chip.

**32 waves.**  All 32 drips together match the sum of the 32 single drips to within 0.0015% of the peak, not perfectly. Whole numbers are rounded at every step.

**Mazes.**  The rule moves in eight directions, so the bands look slightly angular beside a true circle.

**Light.**  At the edge of the shadow, 10 of the 32,768 rays were called differently from the textbook edge, which has 840 rays falling in. Those rays pass within 0.6% of the edge and were still falling in when the program stopped. In the larger run, 374 rays that pass right at that edge land up to 2.21 hole radii from the finer calculation. The processor gives the same values, so the cause is step size and rounding, not the chip.

### 4.2 What went wrong first

The first small Ripple program gave wrong values at every point, the same way in five of five runs. It was a storage bug in the program, not the chip or the physics. Copying that one bug on a processor reproduced every wrong value, and it was fixed the same day.

### 4.3 What a p-value shows

A tiny p-value only rules out "no relation at all", and neighboring points are not independent. The stronger evidence is the count of wrong values and the largest gap.

### 4.4 Limits

These runs show that the NPU computes these equations correctly at this size, on one PC, on one day. They say nothing about how well the language models read. The models themselves are a separate test: on 120 questions, Ripple, Ocean and Lattice gave the same answers on the NPU as on a processor, and Spanner gave a different answer on 10. After a fix on December 30, Spanner gives the same answer as the processor on all 120. The color, smoothing, glow and background sky were added on a processor. A run with [learned settings](https://covalentnpu.com/research-learned-rule)  is a separate paper.

## 5. The pictures and the film on the home page

**The black hole is a comparison.**  It shows the idea of working with what is near. It is not how the software works.

**The large pictures.**  They are drawn on other computers from the same equations as the runs above. In the pond picture the rings come from the wave equation, and the drop, hills and sky are drawn. A real black hole is ringed by hot gas, not water.

**Not yet tested on the NPU.**  The rule behind the road network, in the Spanner picture and in the film, and the flow calculation behind the power grid picture. The grid solver itself has been [tested on the NPU](https://covalentnpu.com/grids) . The road rule measures straight lines; the curves are drawn. The grid's layout is the one stored with the data, so it does not look like a map of Britain.

**The film.**  It was rendered in the cloud. The 4x in the film is measured: 2,048 characters in 6.51 ms, against 26.27 ms for a transformer on the same NPU. Both were untrained models of the same shape, because training does not change the speed. On short text the transformer is quicker, as the [benchmarks](https://covalentnpu.com/benchmarks)  show. The star positions come from d3-celestial [2].

## 6. Conclusion

At this size, the NPU computes waves, mazes and bent light without a wrong value, and it gives the equations' own constants back. It does not yet do so faster than a good processor program. The road network and the power flow are the two rules on the home page that have still to be run.

## Appendix: questions

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- O. James, E. von Tunzelmann, P. Franklin and K. S. Thorne. [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) . Classical and Quantum Gravity (2015).
- O. Frohn. d3-celestial, star positions. Copyright (c) 2015, Olaf Frohn. [BSD license](https://covalentnpu.com/media/star-list-license.txt) .

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
