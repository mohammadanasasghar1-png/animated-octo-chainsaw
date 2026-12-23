# Four copies of a Covalent model on four cores now keep 85% of a straight four-fold gain, up from 24%

> A change in how Covalent's models share processor cores lifted four copies on four cores from 24% to 85% of a straight four-fold gain.

Source: https://covalentnpu.com/story-2026-12-21-four-copies-85-percent.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Monday, December 21, 2026 › Real test · scaling

Real test · scaling

**Covalent**  · 8:20 PM ET, Monday, December 21, 2026 (New York) · 1 min read

## Abstract

A model that is cheap per question only pays off if it can be multiplied: four copies on four cores should answer four times as many questions. Covalent's scaling test found that its copies were sharing one pool of cores, so four copies kept only 24% of that four-fold gain. Covalent presents a thread budget that gives each copy its own core. On 960 questions, four copies of the Ripple language model now keep 85% of a straight four-fold gain, answering 2,553 questions a second compared with 1,602 before, and four copies of Lattice keep 90% (960 a second, up from 706).

Four copies of Covalent's Ripple language model now answer 2,553 questions a second on a four-core processor, 1.6 times the 1,602 they managed when all copies shared one pool of cores. That is 85% of a straight four-fold gain, up from 24%. For Lattice the figure is 90%, at 960 questions a second, up from 706.

The old setup let every copy use every core, so the copies spent their time waiting on each other. Giving each copy one core of its own removed the queue. Splitting the cores evenly among copies gave almost the same result. One run, best of five rounds, on a 4-core server processor.

### Key numbers

Share of a four-fold gain, before

24%

After, Ripple / Lattice

85% / 90%

Ripple, questions a second

1,602 to 2,553

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes.html) 8:20 PM ET · 2 min read
- [Covalent's grid solver now gives certified answers on 57 of 65 public test grids, up from 42](https://covalentnpu.com/story-2026-12-21-grid-solver-57-of-65-public-grids.html) 8:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Monday, December 21, 2026
