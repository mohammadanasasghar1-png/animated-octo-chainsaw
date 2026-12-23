# Covalent's grid solver now gives certified answers on 57 of 65 public test grids, up from 42

> A new version of Covalent's grid solver gives certified answers on 57 of 65 public test grids, up from 42 the version before.

Source: https://covalentnpu.com/story-2026-12-21-grid-solver-57-of-65-public-grids.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Monday, December 21, 2026 › Real test · public benchmark

Real test · public benchmark

**Covalent**  · 8:20 PM ET, Monday, December 21, 2026 (New York) · 1 min read

## Abstract

Power-grid operators must find the cheapest way to meet demand every hour, and public test libraries such as PGLib-OPF let any solver be checked on the same grids. The previous version of Covalent's grid solver refused many large grids because their values fell outside the range its tiles handle. Covalent presents version 4.2, which rescales such grids automatically before solving. On the 65 PGLib-OPF typical cases up to 30,000 points, it now returns a certified answer equal to the standard HiGHS solver on 57 grids, compared with 42 for version 4.1, with the largest difference in cost below one part in 100 billion. Solved once from scratch, it was faster than single-thread HiGHS on 18 of the 35 grids with 2,000 points or more (median 1.18 times) and slower on all 22 smaller grids.

Version 4.2 of Covalent's grid solver returned certified answers on 57 of 65 grids in PGLib-OPF, the standard public library of power-grid test cases, compared with 42 for version 4.1. Every certified answer matched the cost found by HiGHS, a standard open-source solver, to within one part in 100 billion.

Eight grids remain: six large French grids still fall outside the solver's range, one fails while it is being set up, and one, with 8,387 points, ends unsolved. Solved once from scratch on a server processor, version 4.2 was faster than single-thread HiGHS on 18 of the 35 grids with 2,000 points or more, with a median of 1.18 times, and slower on every smaller grid.

### Key numbers

Certified grids, version 4.2

57 of 65

Certified grids, version 4.1

42 of 65

Largest grid tested

30,000 points

### Words used here

PGLib-OPF

A public library of power-grid test cases used to compare solvers.

HiGHS

A widely used open-source solver, the reference here.

Certified

Comes with a proof that no cheaper answer exists.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes.html) 8:20 PM ET · 2 min read
- [Four copies of a Covalent model on four cores now keep 85% of a straight four-fold gain, up from 24%](https://covalentnpu.com/story-2026-12-21-four-copies-85-percent.html) 8:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Monday, December 21, 2026
