# A wave rule learned from examples runs on the NPU with no wrong values

> Working paper: a wave rule learned from 12 simulated waters, tested on 20 new ones and run five times on the NPU with no wrong values. Not a speed win.

Source: https://covalentnpu.com/research-learned-rule  
Publisher: Covalent (covalentnpu.com)

Blue and gold rings spreading from one point and bending as they go Computed live in your browser. Tap to start a ripple.

**Refraction of a circular wavefront over water of varying depth** Rings from one drip, over a sea floor that is not flat. They slow down where the water is shallow, and bend. An illustration, not one of the test waters.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

December 29, 2026. Working paper, not peer reviewed.

## Abstract

We test whether a wave rule can be learned from examples and then run on an NPU without losing accuracy. The rule learned from 12 simulated waters and was frozen before testing. On 20 waters it had never seen, its largest gap after 400 steps was 0.0061% of the wave's peak, where 1% was allowed. A rule set by hand from the true laws reached 0.0074%, and one average wave speed everywhere missed by as much as 118%. In each of five NPU runs, 0 of 655,360 values were wrong. The NPU was not faster than the processor. The data were simulated, and the form of the equation was given.

## 1. Introduction

In Covalent's earlier wave tests, a person typed in how fast water moves at each depth. For many real problems nobody knows those settings, but there are recordings of what happened.

This paper takes the first step. It asks two questions. Can the settings be learned from examples? And does the learned rule survive the move to the NPU, which works in whole numbers?

## 2. Data and method

**Data.**  The examples came from 12 simulated waters with different depths and shores. The test used 20 new waters with new drips and wave periods, and played no part in the learning.

**What was given.**  The form of the wave equation was given. How wave speed depends on depth, and how waves fade near a shore, had to be learned. The method itself is not described in this paper.

**Pass mark, set before training.**  On every one of the 20 waters, the largest gap after 400 steps had to be at most 1% of the wave's peak. On the NPU, every value had to match.

**Baselines.**  The learned rule was compared with a rule set by hand from the true laws, as a yardstick, and with one average wave speed everywhere.

Two sets of blue and gold rings spreading toward each other and meeting along a line

Finding

On 20 waters it had never seen, the learned rule's largest gap was 0.0061% of the wave's peak.

The test allowed 1%. One average wave speed everywhere missed by as much as 118%. The waters were simulated.

**The meeting of two wavefronts over uneven depth.**  Rings from two drips, drawn up to the line where they meet. They bunch up where the water is shallow and slow. An illustration, not one of the test waters.

## 3. Results

### 3.1 Accuracy

The learned rule passed. It came as close as the rule set by hand (Table 1). One average wave speed everywhere failed badly, so the learning mattered.

**Table 1.**  Largest gap on 20 new waters after 400 steps, in % of the wave's peak. Lower is better.

| Rule | Largest gap |
|---|---|
| Learned rule | 0.0061% |
| Set by hand from the true laws | 0.0074% |
| One average wave speed everywhere | 118% |
| Most the test allowed | 1% |

### 3.2 On the NPU

In each of five runs, 0 of 655,360 values were wrong, compared with the same whole-number calculation on a processor. The run files were checked a second time on another machine.

**Table 2.**  Time for 400 steps, in ms.

| Where | Time |
|---|---|
| NPU, five runs | 3.04 to 3.43 |
| Four processor threads, same session | 4.00 |
| Four processor threads, a similar wave earlier that day | 1.72 |

## 4. Discussion

### 4.1 What was different

The learned rule and the hand-set rule do not give identical values at every step, but the gaps stay far below the mark over 400 steps.

### 4.2 Limits

The waters were simulated and had no noise. The rule recovers a law that was already known; it does not discover one. The result says nothing about how well Covalent's language models read.

This is not a speed win: the processor's own time changed from 1.72 to 4.00 ms within the day, and the NPU sits between the two.

## 5. Conclusion

A rule learned from examples can run on the NPU as accurately as one set by hand, on simulated water. The next step is measured data, where there is noise and nobody can give the equation. [The satellite paper](https://covalentnpu.com/research-satellite)  is a first try.

## Appendix: the runs

**Table A1.**  The five NPU runs.

| Run | Wrong values of 655,360 | ms for 400 steps |
|---|---|---|
| 1 | 0 | 3.04 |
| 2 | 0 | 3.16 |
| 3 | 0 | 3.33 |
| 4 | 0 | 3.43 |
| 5 | 0 | 3.25 |

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- Covalent. [What ran on the NPU: the wave equation set by hand](https://covalentnpu.com/research-npu) . December 29, 2026.

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
