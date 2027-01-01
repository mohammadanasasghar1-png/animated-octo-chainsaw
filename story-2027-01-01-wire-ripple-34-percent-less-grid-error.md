# Trained on one AI PC, Covalent's Wire Ripple makes 34% less grid error than a transformer

> Trained and scored on a single AI PC, Covalent's Wire Ripple made 34% less error than a transformer on a public power-flow benchmark, and kept a 22% lead when the models ran on the NPU.

Source: https://covalentnpu.com/story-2027-01-01-wire-ripple-34-percent-less-grid-error  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Friday, January 1, 2027 › Real test · one AI PC

Real test · one AI PC

**Covalent**  · 9:43 AM ET, Friday, January 1, 2027 (New York) · 3 min read

## Abstract

Every time a grid operator plans to move power, software must first solve the power flow: the voltage at every substation that makes the power going in and out balance. The standard Newton method is exact, and researchers are training AI models to answer many cases quickly, but those models are usually trained on large servers, which leaves open how well a small one can learn the job on an everyday machine. Covalent presents a same-machine test of Wire Ripple, its small AI design that reads the grid along its real power lines, on PF-Delta, a public benchmark from an MIT lab. With each model trained for 20 minutes on one processor thread of an AI PC, Wire Ripple left an average of 1.86 megawatts of unexplained power per substation on the 118-bus grid, against 2.84 for a transformer, 34% less, and 3.46 against 4.78, 28% less, with up to two lines out. In a separate test on the NPU, using weights trained in the cloud, it scored 2.17 against 2.77, 22% less. The transformer completed fewer training steps in the same time, so part of the lead is faster learning.

**Earlier in the Grid series**
- [Dec 25: On a public MIT power-flow benchmark, Covalent's design makes 25% less error than a transformer](https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error)
- [Dec 24: Covalent's grid solver clears congestion cases 17 times faster by skipping lines that can't overload](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster)

**Given the same 20 minutes of training on the same AI PC, Covalent's Wire Ripple made 34% less error than a transformer.**  On the 118-bus grid of PF-Delta, a public power-flow benchmark, it left 1.86 megawatts of unexplained power per substation, against 2.84. On December 25 the same race on a cloud server gave a 25% lead. The runs on the PC finished on December 27.

## The job

Before a grid operator moves power, software must find the voltage at every substation so that the power flowing in equals the power flowing out. The benchmark puts each model's answer into the laws of physics and measures how much power is left unexplained. Zero is a perfect answer. The unit is the megawatt-equivalent (MVA) per substation.

## Trained on the PC

| Error per substation, trained 20 minutes on the PC, 2 runs | Nothing out | Up to 1 line out | Up to 2 lines out |
|---|---|---|---|
| Wire Ripple (Covalent) | 1.86 | 2.87 | 3.46 |
| Ripple, one row (Covalent) | 2.25 | 3.43 | 4.03 |
| Transformer | 2.84 | 4.23 | 4.78 |
| Straight-line model, the shared start | 3.33 | 4.78 | 5.29 |
| Wire Ripple against the transformer | 34% less | 32% less | 28% less |

Both Wire Ripple runs beat both transformer runs in every column. On the 600 hardest cases, near voltage collapse, all errors are far larger and the lead narrows to 12%: 23.3 against 26.4.

## Run on the NPU

| Error per substation, cloud-trained weights, 1 run, on the NPU | Nothing out | Up to 1 line out | Up to 2 lines out |
|---|---|---|---|
| Wire Ripple (Covalent) | 2.17 | 3.29 | 3.84 |
| Transformer | 2.77 | 4.12 | 4.67 |
| Wire Ripple against the transformer | 22% less | 20% less | 18% less |

**The accuracy lead carries over to the NPU.**  A first NPU run of Wire Ripple scored 6.04; after a correction to how the model was prepared, with the same weights, it scored 2.17, close to its 2.11 on the processor. The gain here is in accuracy, not speed: one case took 4.93 milliseconds on the NPU and 1.39 on the processor, in single runs.

## What the score does and does not show

The budget was equal time, not equal steps. In 20 minutes the transformer completed 1,254 to 1,606 training steps and Wire Ripple 4,809 to 6,250, so part of the lead comes from learning faster per minute.

The result is a lead over a transformer, not the top score on this test. A newer published model, [GENCO](https://arxiv.org/abs/2608.09921) , reports 0.27 with nothing out on the same 118-bus grid and the same kind of training cases; Covalent did not rerun it. The classic Newton method also stays ahead: a single Newton step from the average answer, with no AI model, gets 2.01, 3.20 and 3.10 in the three columns, level with Wire Ripple overall, and further steps go far lower.

## Three ways to read it

Technically: at an equal compute budget on one machine, Wire Ripple's mean power-balance residual on PF-Delta's 118-bus test was 1.86 MVA per bus against 2.84 for a transformer of comparable size.

In plain words: every answer is checked against physics, and Covalent's answers were off by about a third less after the same practice time.

As an everyday picture: two students get the same 20 minutes to prepare for a timed test on a city's water pipes. One studies the pipe map itself, gets through more practice questions, and hands in answers with a third less error.

Footnote: 6,600 test cases, never used in training, 600 of them near voltage collapse. Wire Ripple has 209,621 weights against 157,973 for the transformer; the one-row Ripple, at 163,541, made 21% less error than the transformer. The models trained on the PC were scored on its processor and graphics chip, with equal errors to three decimals; the NPU rows use the cloud-trained weights.

### Key numbers

Error, trained on the PC, Wire Ripple / transformer

1.86 / 2.84 (34% less)

Error, up to 2 lines out

3.46 / 4.78 (28% less)

Error on the NPU, cloud-trained

2.17 / 2.77 (22% less)

Training budget

20 minutes each, one processor thread

Best published score found

0.27 (GENCO, not rerun)

### Words used here

Power flow

The voltage at every substation that makes power in equal power out.

Bus

A connection point on the grid, such as a substation.

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Training step

One round of practice, after which a model adjusts itself.

Newton method

The classic exact way to solve the power flow, improving an answer step by step.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [With Earth taken out, its neighbors' errors give back the weight of Earth and Moon, 0.009% off](https://covalentnpu.com/story-2027-01-01-earth-removed-and-weighed-by-its-neighbors) 8:29 AM ET · 2 min read
- [Seen from two angles, the Sun keeps one size, with no sign of a black hole inside it](https://covalentnpu.com/story-2027-01-01-sun-one-size-from-two-angles) 8:29 AM ET · 3 min read
- [With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula](https://covalentnpu.com/story-2027-01-01-galaxy-speeds-with-no-formula-given) 8:29 AM ET · 3 min read
- [In 107 galaxies, Covalent finds the outer ring is typically 2.28 times as wide as the inner one](https://covalentnpu.com/story-2027-01-01-two-rings-of-107-galaxies) 8:29 AM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Friday, January 1, 2027
