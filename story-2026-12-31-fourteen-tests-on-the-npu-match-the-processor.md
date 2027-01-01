# Fourteen Covalent tests on the NPU match the processor on all 133 million values, twice

> Mazes, water waves, a black hole, a star's orbit, falling raindrops. Fourteen tests, two fresh starts each, and not one value out of place.

Source: https://covalentnpu.com/story-2026-12-31-fourteen-tests-on-the-npu-match-the-processor  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Thursday, December 31, 2026 › Real test · NPU

Real test · NPU

**Covalent**  · 2:43 PM ET, Thursday, December 31, 2026 (New York) · 2 min read

## Abstract

An NPU works with short whole numbers, so any calculation moved onto it must be checked for errors and for answers that change from one run to the next. Covalent presents a repeat of its physics and planning tests on the NPU of an AI PC, each from two fresh starts. Ten tests that had run before gave 0 wrong of 117,485,056 values per start against a processor, and none had changed since December 29 and 30. Four tests that had only run on a server ran on the NPU for the first time, with 0 wrong of 15,455,232 values per start and the same scores as before. A separate check of the language models found a fault: in 3,600 question runs each, the NPU returned one or more scores left over from the previous question in 17 runs with Ripple, 17 with the first version of Spanner, 4 with the corrected Spanner and 9 with Lattice. No answer changed. Whether the cause lies in the chip or in its maker's software is open.

**Fourteen tests ran twice on the NPU of an AI PC, and all 132,940,288 values in each run matched the processor.**  One large test supplied about 97 million of them. As a control, a single wrong bit was planted, and the check found it.

## Four firsts

Ten of the tests had run on the NPU before, among them mazes, water waves, a black hole and battery charging. Four had only run on a server. On the NPU they gave the same scores.

| First time on the NPU | Score | Baseline |
|---|---|---|
| Turn of the star S2's orbit | 99.9% of Einstein's value | 0, Newton's gravity alone |
| Outer speed of 74 galaxies, typical miss | 11.7% | 53.3%, gas and stars only |
| Top speed of a 1 mm raindrop | 4.4% too slow | 13.9% too fast, one fixed drag |
| Wind speed from satellite pictures, as a share of what balloons measured (170 comparisons) | 0.967, taken a level lower | 0.726, at the picture's height |

**Correction, January 1, 2027.**  The 0.967 in the wind row took the air lower than the picture's height, and that shift did not hold on other days. The slow speed came from our own tracking rule. [The corrected paper](https://covalentnpu.com/research-satellite) .

The NPU follows the same rule with the same numbers, so matching scores are what should happen. The gaps with nature stay as they were.

## The fault

The language models were asked 120 questions, 30 times over. Once in a while the NPU returned a few scores that belonged to the question before.

| Model | Runs with an old score, of 3,600 | Answers changed |
|---|---|---|
| Ripple | 17 | 0 |
| Spanner, first version | 17 | 0 |
| Spanner, corrected | 4 | 0 |
| Lattice | 9 | 0 |

An earlier check on December 29 found 12 such runs with the first Spanner, and one answer did change then. Reading the result again later did not clear the old score. The physics and planning tests showed no such fault.

A different and steadier Spanner fault was fixed on December 30. The NPU used to disagree with the processor on 10 of 120 questions. It now agrees on all 120, and on 498 of 500 in a wider set.

## In plain words

A calculator that is right a hundred million times is only useful if it is right the next time too. These tests say the NPU is, for this arithmetic. The language models have a rare slip, about 1 run in 210 for Ripple, too small to change an answer here.

## An everyday picture

Think of a cashier who adds every bill perfectly all day. Once in a few hundred customers, one line from the previous receipt prints on yours. The total nearly always comes out right, but you would want the printer fixed.

### Key numbers

Values checked per run

132,940,288

Wrong values

0

Fresh starts

2

Tests new to the NPU

4 of 14

Old scores, Ripple

17 of 3,600 question runs

Where it ran

The NPU of one AI PC

### Words used here

NPU

A chip built for AI, found in AI PCs beside the processor and the graphics chip.

Fresh start

The program is closed and loaded again, so nothing carries over from the last run.

Score

The number a language model gives each possible answer. The highest one wins.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Covalent predicts how galaxies bend light from how they spin, with a typical miss of 8.2%](https://covalentnpu.com/story-2026-12-31-galaxy-spin-predicts-bent-light) 2:50 PM ET · 4 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Thursday, December 31, 2026
