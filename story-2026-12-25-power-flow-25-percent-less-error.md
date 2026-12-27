# On a public MIT power-flow benchmark, Covalent's design makes 25% less error than a transformer

> On a public power-flow benchmark from an MIT lab, Covalent's Wire Ripple, a design that reads the grid along its real power lines, made 25% less error than a transformer given the same 20 minutes of training.

Source: https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Friday, December 25, 2026 › Real test · public benchmark

Real test · public benchmark

**Covalent**  · 8:20 PM ET, Friday, December 25, 2026 (New York) · 3 min read

## Abstract

Every time a grid operator plans to move power, software must first solve the power flow: the voltage and angle at every substation that make the power going in and out of each one balance. The standard Newton method is exact but works one case at a time, so researchers are training AI models to give fast answers for thousands of cases, and an MIT lab released PF-Delta, a public benchmark with its own data, split and error score, to compare them. Covalent presents Wire Ripple, one of its small AI designs laid out along the grid's real power lines, trained at an equal compute budget against a transformer and Covalent's other designs. On PF-Delta's 118-bus grid, with every model trained for 20 minutes on one server processor thread and scored on 6,000 unseen cases, Wire Ripple left an average of 2.10 megawatts of unexplained power per substation with nothing out of service, against 2.80 for the transformer, 25% less, and 3.79 against 4.73, 20% less, with up to two lines out. Covalent's one-row Ripple, at almost the same size as the transformer, also beat it, at 2.42.

**Earlier in the Grid series**
- [Dec 24: Covalent's grid solver clears congestion cases 17 times faster by skipping lines that can't overload](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster.html)
- [Dec 21: Covalent's grid solver now gives certified answers on 57 of 65 public test grids, up from 42](https://covalentnpu.com/story-2026-12-21-grid-solver-57-of-65-public-grids.html)

Given the same 20 minutes of training, Covalent's Wire Ripple made 25% less error than a transformer on PF-Delta, a public power-flow benchmark released by an MIT lab. On the 118-bus test grid it left 2.10 megawatts of unexplained power per substation, against 2.80 for the transformer. With one or two power lines out of service, the lead held at 20% to 23%.

## The job

Before a grid operator moves power, software must work out the voltage at every substation so that the power flowing into each one equals the power flowing out. This is called the power flow. The classic Newton method solves it exactly, but one case at a time. An operator who wants to check thousands of what-if cases, such as a line failing or demand jumping, needs something faster, which is why researchers are training AI models to do it. PF-Delta gives everyone the same data, the same training and test split, and the same error score.

The score is simple: plug a model's answer into the laws of physics and measure how much power at each substation is left unexplained. Zero means a perfect answer. It is counted in megawatt-equivalents (the benchmark's unit is MVA).

## The result

| 118-bus grid, error per substation, 2 runs | Nothing out | Up to 1 line out | Up to 2 lines out |
|---|---|---|---|
| Wire Ripple (Covalent) | 2.10 | 3.22 | 3.79 |
| Ripple, one row (Covalent) | 2.42 | 3.66 | 4.24 |
| Transformer | 2.80 | 4.18 | 4.73 |
| Straight-line model | 3.33 | 4.78 | 5.29 |
| Wire Ripple against the transformer | 25% less | 23% less | 20% less |

Every model started from the same straight-line answer and trained for the same 20 minutes on one server processor thread. Model sizes and the time budget were fixed before any test score was seen. The 6,000 test cases were never used in training.

For context, the benchmark's own paper reports 4.0, 5.6 and 6.3 for its best network, CANOS-PF, trained on a graphics chip. That is a published number Covalent did not rerun, so it is a reference point, not a head-to-head.

## Pound for pound

Wire Ripple is somewhat larger than the transformer, 209,621 weights against 157,973. The fair weight-class comparison is the one-row Ripple, at 163,541 weights: it still made 14% less error than the transformer, 2.42 against 2.80. Following the real power lines took the lead to 25%.

## Three ways to read it

Technically: at an equal compute budget, Wire Ripple's mean power-balance residual on PF-Delta's 118-bus test set was 2.10 MVA per bus against 2.80 for a transformer of comparable size, a 25% reduction that holds at 20% to 23% under one and two line outages.

In plain words: every answer is checked against physics. Covalent's answers broke the rules by a quarter less than the transformer's, after the same amount of practice.

As an everyday picture: give two students the same 20 minutes to study a city's water pipes, then ask each how much water is in every pipe. The one who studies the pipe map itself, rather than a list of pipes in no order, makes fewer mistakes, and keeps making fewer when a pipe is closed for repairs.

Footnote: this is a software-layer result, measured on a server processor. The classic Newton method remains about a million times more exact; the case for AI models is checking many cases quickly. Near voltage collapse, the hardest 600 cases, the designs were close: 24.7 for Wire Ripple against 26.2 for the transformer.

**Next in the Grid series**

The same race moves to the AI PC: each design trained for the same time on that one machine, then scored on the same 6,000 unseen cases on its processor, graphics chip and NPU, so the error and the chip come from one machine.

### Key numbers

Error, nothing out, Wire Ripple / transformer

2.10 / 2.80 (25% less)

Error, up to 2 lines out

3.79 / 4.73 (20% less)

Same-size Ripple / transformer

2.42 / 2.80 (14% less)

Training budget

20 minutes each, one processor thread

Test cases

6,000 unseen, 118-bus grid

### Words used here

Power flow

The voltage at every substation that makes power in equal power out.

Bus

A connection point on the grid, such as a substation.

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Equal compute budget

Every model gets the same training time.

PF-Delta

A public power-flow benchmark released by an MIT lab in 2025.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Cheapest for Whom? Four Questions Behind Every Electricity Market](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions.html) 3:15 AM ET · 3 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Friday, December 25, 2026
