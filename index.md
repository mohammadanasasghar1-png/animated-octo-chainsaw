# Grid problems, solved on the NPU

> Covalent (covalentnpu.com) solves power-grid, battery and outage problems exactly on the NPU, the AI chip in new PCs: up to 18.4x faster than HiGHS solving each hour from scratch.

Source: https://covalentnpu.com/  
Publisher: Covalent (covalentnpu.com)

Custom NPU kernels and a scheduler run each step where it fits on the NPU, CPU or GPU.

[View the deck](https://covalentnpu.com/deck.pdf)

## Latest headlines

[All headlines →](https://covalentnpu.com/headlines)

[

**Ripple on the NPU**

Real testNPU

### On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer

Dec 28, 2026

](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu) [

**n, not n²**

Real testN against n²

### Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer

Dec 27, 2026

](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step) [

**Mailbox as a graph**

Real testEmail as a graph

### Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately

Dec 26, 2026

](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)

**Power grids** Real French demand, 2019

## 9,241-bus grid

The same 504 hours, solved four ways. Lower is better.

HiGHSfrom scratch102.6 s

Chip pipelineNPU + CPU, Covalent8.06 s

HiGHShot start2.85 s

Chained finishCPU, Covalent0.86 s

Real test, Dec 14, 2026. Seconds on the charger, joules on battery. Baseline: HiGHS, the leading open solver, from scratch and reusing the last hour's answer. The chained finish comes from a separate CPU-only session.

Tested on public data, against named baselines

- PGLib grids
- ENTSO-E demand
- CAISO prices
- HiGHS
- Long Range Arena
- PF-Delta

## Covalent in 76 Seconds

The problem, the method and the NPU results, each with its baseline

Moving pictures are illustrations of the rules, not recorded chip runs. Numbers are real tests on the NPU, December 2026.

Mohammad (Mo) Asghar, founder of Covalent

Founder

## Mohammad (Mo) Asghar

A physics student from Lahore who became a computer scientist, a payments engineer and an energy strategy consultant, and then put all four to work on one problem: making the AI chip in new PCs solve power grids exactly.

[Read the founder's story](https://covalentnpu.com/founder) [For investors](https://covalentnpu.com/investors)

## One method, many markets

Power grids

### Every hour certified exact

Real French demand on a 9,241-bus public grid: 18.4x faster on the NPU than HiGHS from scratch on Dec 7, 12.7x in the Dec 14 rerun.

[Explore grids](https://covalentnpu.com/grids)

#### Prices settle across the tiles

Illustration, not a recorded chip run

Battery scheduling

### 10,000 charge plans at once

Each one exact, at 2.5x less energy than the best batched CPU.

[Explore batteries](https://covalentnpu.com/battery)

#### Energy per schedule

Real test on battery, single run, synthetic prices

NPUall answers exact **2.85 µJ**

Best batched CPU1.4x faster than the NPU on battery **7.05 µJ**

Batch time, NPU10,000 schedules, on the charger **2.35 ms**

Outage screening

### Every line, every hour

Every single-line outage checked, every hour, on the NPU, at 1.8x less energy than the tuned CPU.

[Explore screening](https://covalentnpu.com/screening)

#### One screening pass

9,241 buses, 496 hours, Dec 14, 2026

Outage-hours checkedevery single-line outage **8.1 million**

True overloads missed162,000 in the test **0**

Cases left unsureflagged for a full check **644**

Markets

### One close feeds the next open

Opening direction, read from a ring of eight markets: 85–93% right on strong-signal days, against 55–71% on a placebo test.

[Explore markets](https://covalentnpu.com/markets)

#### A ring of eight markets

Illustration. A plain linear model ties on direction.

## How an hour is solved

#### Prices rippling across the tiles

Illustration, not a recorded chip run

#### France 2019 on the NPU

Grid-hours solved

25,200

Matching HiGHS

25,194

Proven to have no solution

6

Disagreements

0

Real test, Dec 15, 2026, three public grids

#### A two-bus certificate

The plan's cost, a ceiling

$2,500

50 × $20 + 30 × $50

The price floor, from duality

$2,500

$20 × 20 + $50 × 60 − 30 × $30

Verdict

Optimal

Ceiling equals floor, so no plan is cheaper

Ripple on the NPU

Prices and flows update round by round on 32 tiles, each tile talking only to its neighbours.

- Integer arithmetic on the tiles
- Matches a CPU copy bit for bit
- 19–22 W above idle, against 28–37 W for HiGHS [Read the method →](https://covalentnpu.com/method)

Exact finish

The CPU lands the exact answer from the tiles' result.

- The same lowest cost as HiGHS, to within 1e-8
- 25,200 grid-hours of French demand
- 0 disagreements with HiGHS [See the record →](https://covalentnpu.com/grids)

Certificate

Every line legal and the price floor equal to the plan's cost, or a proof that no plan exists.

- A price floor that no plan can beat
- Checked every hour
- Small enough to check by hand on two buses [Check one by hand →](https://covalentnpu.com/method) [See all results](https://covalentnpu.com/results)

## Results, each against its own baseline

[

**Power flow**

Public benchmark

### On a public MIT power-flow benchmark, Covalent's design makes 25% less error than a transformer

Read more](https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error) →

[

**Congestion**

Grid solver

### Covalent's grid solver clears congestion cases 17 times faster by skipping lines that can't overload

Read more](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster) →

[

**Long reading**

Public benchmark

### Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs

Read more](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs) →

## Every number names its baseline

A multiple means nothing without the thing it is measured against.

[Labels and limits →](https://covalentnpu.com/labels)
- **Real test** Ran on the chip or CPU, and was measured
- **Illustration** Shows the rule, not a recorded run
- **Analogy** A mapping, not yet tested
- **Losses shown** Where the baseline is stronger, the pages say so

## The full case, in one deck

[View the deck](https://covalentnpu.com/deck.pdf)
