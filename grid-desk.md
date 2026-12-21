# Grid What-If Desk

> Try a what-if on a toy grid (heat wave, windy night, data center, line repair), then see measured results for Covalent's NPU and processor routes, each with its baseline.

Source: https://covalentnpu.com/grid-desk.html  
Publisher: Covalent (covalentnpu.com)

Dashboard

The three questions every power trader asks, shown on a toy grid and answered with measured results

Illustration: a change rippling across tiles

## Grid What-If Desk in Brief

What this page shows and what it found

### Abstract

When a wire on the grid fills up, prices on either side of it split, and whoever saw it coming wins. This desk first shows that effect on a toy grid: pick a heat wave, a windy night, a new data center or a line repair and watch one full wire move the price. It then presents measured results on real benchmark grids. In one fixed minute, Covalent's processor route prices the most hours on the two larger grids. The NPU route beats HiGHS solving each hour from scratch but trails HiGHS reusing the previous hour. On outage screening and battery plans, the NPU uses less energy than the tuned processor versions.

## Try a What-If

Pick a scenario from the playbook's list of what causes jams

Illustration

### Price map, one hour

Three zones joined by four wires. Each square is a point on the grid, coloured by its price. Numbers on a wire are MW flowing / MW limit; a red wire is full.

Illustration

### Normal day

Price gap, West to City

Cost of the hour

Wires full

Wind used

#### Plants running, cheapest first

## The Same Minute, Four Ways

Covalent's two routes measured side by side with the leading competitor

Real test

### Exact whole-grid answers in one minute

Time held constant: how many hours of the grid each method prices exactly in 60 seconds. Longer is better.

### Energy per 1,000 answers

Joules drawn above idle, measured on battery power. Shorter is better.

Real test on NPU hardware, December 14, 2026, one battery session, all four methods back to back. Each method priced the same 504 hours of real French demand (2019) on a public benchmark grid; every answer exact. Baselines: HiGHS solving each hour from scratch, and HiGHS reusing the previous hour's answer (hot-started). Single session: repeats and an outside rerun are still to come.

## Path, Hour, Price Scorecard

Where the engine wins, ties and loses, each with its yardstick

|  | **Path** screening line outages | **Hour** battery charge plans | **Price** against HiGHS from scratch | **Price** against HiGHS hot-started |
|---|---|---|---|---|
| Problem | 9,241-point grid | 10,000 plans at once | Hourly prices on 1,354 / 2,869 / 9,241 points | Same three grids, stronger yardstick |
| Result | 0.082 J per hour screened on the NPU, 1.8x less energy than 0.145 J | 2.85 µJ a plan, 2.5x less energy than 7.05 µJ, at 0.7x the speed | NPU route 4.0x / 6.9x / 18.4x faster | Processor route 2.5x to 3.1x faster on the two larger grids, about level on the smallest; NPU route slower on most grids |
| Measured against | Tuned processor-only screen, which is 2.2x faster | Best batched processor version | HiGHS from scratch, best 8 cores | HiGHS reusing the previous hour's answer |
| Outcome | Energy win | Energy win | Win | Processor win, NPU loss |

### Pathscreening line outages

Problem

9,241-point grid

Result

0.082 J per hour screened on the NPU, 1.8x less energy than 0.145 J

Measured against

Tuned processor-only screen, which is 2.2x faster

Outcome

Energy win

### Hourbattery charge plans

Problem

10,000 plans at once

Result

2.85 µJ a plan, 2.5x less energy than 7.05 µJ, at 0.7x the speed

Measured against

Best batched processor version

Outcome

Energy win

### Priceagainst HiGHS from scratch

Problem

Hourly prices on 1,354 / 2,869 / 9,241 points

Result

NPU route 4.0x / 6.9x / 18.4x faster

Measured against

HiGHS from scratch, best 8 cores

Outcome

Win

### Priceagainst HiGHS hot-started

Problem

Same three grids, stronger yardstick

Result

Processor route 2.5x to 3.1x faster on the two larger grids, about level on the smallest; NPU route slower on most grids

Measured against

HiGHS reusing the previous hour's answer

Outcome

Processor win, NPU loss

Every column is a real test on NPU hardware, December 2026. Full list with dates: [Results](https://covalentnpu.com/results.html) .

## Exact Every Time

Speed only counts if the answer is right

grid-hours of real French demand priced, week by week

**25,200**

disagreements with HiGHS on those hours

**0**

of answers shipped with a certificate, or a proof that no plan exists

**100%**

Real test, December 15, 2026. Baseline: HiGHS answers for the same hours.

## The Idea Behind the Desk

Three Questions Behind Every Power Trade

[Read the Thesis](https://covalentnpu.com/thesis.html)

Scenario list and the path, hour and price framing follow [Enverus](https://www.enverus.com/) , The Virtual Power Trading Playbook: A Guide to Path, Timing and Price (August 2025). Covalent is not affiliated with Enverus.
