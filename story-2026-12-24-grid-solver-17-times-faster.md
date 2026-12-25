# Covalent's grid solver clears congestion cases 17 times faster by skipping lines that can't overload

> Covalent's grid solver now skips the power lines that cannot reach their limit, which made each congestion case 17 times faster on the same processor and brought its proven answer 5.5 times closer to the best one.

Source: https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Thursday, December 24, 2026 › Real test · grid congestion

Real test · grid congestion

**Covalent**  · 10:00 PM ET, Thursday, December 24, 2026 (New York) · 4 min read

## Abstract

When a power line is full, grid operators must turn on plants nearer the demand, which are often costlier and dirtier, and in December 2026 Google DeepMind showed that setting phase shifters, devices that steer power from crowded lines to quiet ones, can cut such overloads by about a fifth to a third. The hard part is speed: an operator wants to test thousands of what-if cases, and each case is an optimisation over every line on the grid. Covalent presents a version of its certified grid solver that first finds the lines that cannot reach their limit in any of the cases and leaves them out, then solves all the cases at once and reports, for each, a proven bound on how far its answer is from the best possible one. On the public 1,576-bus competition grid, with 1,080 cases solved together, time per case on the same processor fell from 1.86 to 0.108 milliseconds, 17 times less, because only 132 of 2,427 line limits needed checking, and the proven gap to the best answer shrank from 0.0033 to 0.0006 grid units, 5.5 times smaller. On the AI PC's chips, the solver ran faster on the NPU than on the graphics chip at every grid size tested, by 1.5 to 4 times, and on the full 1,576-bus problem the NPU beat the processor by 1.3 times, 1.43 against 1.86 milliseconds per case.

Covalent's grid solver got 17 times faster on Christmas Eve, on the same processor, with no new hardware. It now leaves out the power lines that cannot reach their limit, and on a public 1,576-bus grid only 132 of 2,427 line limits were left to check. Each congestion case dropped from 1.86 to 0.108 milliseconds, and the proven distance from the best possible answer shrank from 0.0033 to 0.0006 grid units.

## The job

A power line that is full forces the grid operator to run plants on the near side of the jam, which are often the costly ones. A phase shifter is a device that nudges power away from a crowded line and onto a quieter one. In December 2026 Google DeepMind published a model that sets these devices and reported cutting overloads by 22% to 31% on its own test cases. Covalent took the same task on the public grids from the US ARPA-E Grid Optimization Competition and built its own test cases, because Google's are not public. Each case asks: where should every phase shifter be set so that the total overload on all lines is as small as possible?

## What changed

Most lines on a grid are nowhere near their limit in any case an operator would test. The solver now proves which lines cannot reach their limit, leaves them out, and works only on the rest. Every answer still carries a certificate: a proven bound on how far it is from the best possible setting.

| 1,576-bus grid, same processor, 1,080 cases | Time per case | Proven gap to best |
|---|---|---|
| Before: all 2,427 line limits | 1.86 ms | 0.0033 |
| After: 132 line limits | 0.108 ms | 0.0006 |
| Improvement | 17 times less time | 5.5 times smaller |

Gaps are in the grid's own per-unit scale, the standard way power engineers measure flow. All times are the best of 5 runs, 1,000 solver steps, measured on one AI PC on Dec 24, 2026, plugged in.

## Which chip ran it best

The same solver was run on the AI PC's three chips: the processor, the graphics chip and the NPU. The NPU was faster than the graphics chip on every problem. On the full 1,576-bus problem it also beat the processor.

| Time per case, 1,080 cases | NPU | Graphics chip | Processor |
|---|---|---|---|
| 1,576 buses, all lines | 1.43 ms | 3.68 ms | 1.86 ms |
| 1,576 buses, trimmed | 0.151 ms | 0.221 ms | 0.108 ms |
| 617 buses, all lines | 0.328 ms | 1.31 ms | 0.104 ms |
| 617 buses, trimmed | 0.038 ms | 0.062 ms | 0.021 ms |

On the trimmed problems the processor was quickest. Covalent's chip picker, which tries each chip and keeps the fastest, chose the processor on the trimmed 617-bus problem, which was the right call.

## Three ways to read it

Technically: removing constraints that are provably slack shrinks the problem from 2,427 rows to 132 without changing its answer, so each step costs a fraction of the work and the solver reaches a tighter certified bound in the same 1,000 steps.

In plain words: the solver used to look at every power line on the map. Now it first rules out the lines that can never fill up and looks only at the few that can. Less looking means a faster answer, and with the time saved it gets closer to the best one.

As an everyday picture: a traffic controller who watches all 2,427 roads in a city is slower than one who watches only the 132 roads that ever jam. Or think of a timed test like the GRE: if you can skip the questions that cannot change your score, you finish sooner and have time to check the ones that do. The certificate is like a grader who tells you, before results come out, that your score is within a hair of perfect.

Footnote: the timed run was stopped early by a temperature limit when the processor reached 80°C, so 26 of 32 timed blocks finished. Every number here comes from a finished block. Google's overload figures are on its own unpublished cases, so they are context, not a score Covalent beat.

### Key numbers

Time per case, same processor, 1,576 buses

1.86 → 0.108 ms (17 times less)

Proven gap to best

0.0033 → 0.0006 (5.5 times smaller)

Line limits checked

2,427 → 132

NPU against graphics chip

faster at every size, 1.5 to 4 times

NPU against processor, full 1,576-bus problem

1.43 against 1.86 ms (1.3 times)

### Words used here

Phase shifter

A device on a power line that steers power toward or away from it.

Congestion

A power line at its limit, which forces costlier plants to run.

Bus

A connection point on the grid, such as a substation.

Certificate

A proven bound on how far an answer is from the best possible one.

Per-unit

The standard scale power engineers use to compare flows on one grid.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html) 8:20 PM ET · 4 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Thursday, December 24, 2026
