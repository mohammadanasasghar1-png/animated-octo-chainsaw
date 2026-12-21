# Three Questions Behind Every Power Trade

> The Covalent thesis in plain words: every power trade asks which path, which hour and what price, and each answer is a whole-grid calculation the AI chip in new PCs can carry.

Source: https://covalentnpu.com/thesis.html  
Publisher: Covalent (covalentnpu.com)

The idea in plain words

Path, hour and price: why each answer is a whole-grid calculation, and why the chip in every new PC can carry it

Illustration: a change rippling across tiles

## Why It Matters

The Covalent thesis for readers outside engineering

### Abstract

Demand for electricity is rising as data centers come onto the grid, while wind and solar make supply swing by the hour. Buying power where it is cheapest saves money, but wires have fixed capacity: when one fills up, cheap power cannot get through and the price behind the jam spikes. Every trader, grid operator and battery owner therefore faces the same three questions: which path, which hour, and what price. Answering them is one problem repeated thousands of times a day: recalculate the whole grid, exactly, for every what-if, before the market moves.

Covalent presents Ripple and Certify, software that runs these grid calculations on the AI chip (NPU) already built into new PCs. It lays the power grid across the chip's grid of cores, sends each step to the chip that does it best, and attaches a proof to every answer. In tests on real French demand and public benchmark grids, all 25,200 grid-hours matched HiGHS, the leading open solver. Whole-grid prices came 4.0x to 18.4x faster than HiGHS solving each hour from scratch, and battery charge plans used 2.5x less energy than the best batched processor version. Against HiGHS reusing the previous hour's answer, Covalent's processor route leads on the two larger grids while the NPU route still trails.

Covalent · New York City · December 21, 2026 · 4 minute read

## The Problem in Brief

One traffic jam, three questions

Power moves over wires the way cars move over highways. When a line fills up, cheap power cannot reach the buyers behind it and their price climbs. The industry calls this congestion: "like a traffic jam on the power grid," in the words of [Enverus](https://www.enverus.com/) , The Virtual Power Trading Playbook: A Guide to Path, Timing and Price (August 2025). That playbook boils every trade down to three questions.


### Path: which path should I trade?

Where will the jams form? The bet is the price gap between two points.


### Hour: which hour should I bid on?

Prices swing with demand, sun and wind. A battery owner asks the same: when to charge, when to sell.


### Price: how much should I pay?

Whatever the grid will clear at, point by point, hour by hour.

Each answer needs the same thing: a full calculation of the grid (a "solve") for every what-if worth checking, from heat waves and line repairs to a new data center. Testing 200 outages under 10 weather cases for 24 hours is 48,000 solves for one day ahead (illustrative arithmetic). Every solve too slow or too costly to run is a scenario nobody looked at.

## The Solution

Ripple and Certify

**The AI chip in every new PC is a grid, and so is the power system: Covalent maps one onto the other, sends each step to the part of the computer that does it best, and proves every answer.**

The NPU is a small grid of cores, each talking only to its neighbours, and it mostly sits idle. Covalent lays the power grid across those cores, lets prices and flows ripple from core to core, and hands the last exact step to the processor. Every answer ships with a certificate: every wire inside its limit, prices and plan agreeing to the cent, or a proof that no legal plan exists. No black box.

## Results So Far

Real tests on NPU hardware, December 2026, each named with what it is measured against

Exact, every time

25,200 hours of real French electricity demand (2019) priced on public benchmark grids, week by week, with zero disagreements with HiGHS. Baseline: HiGHS answers for the same hours.

Path: screening line outages

On a 9,241-point grid, 0.082 joules per hour screened on the NPU, 1.8x less energy than a tuned processor-only version at 0.145 joules. The processor version is 2.2x faster. Baseline: the same screen, tuned, on the processor alone, on battery power.

Hour: 10,000 battery charge plans at once

Each plan exact, at 2.85 microjoules a plan: 2.5x less energy than the best batched processor version (7.05 microjoules), at 0.7x its speed. Baseline: the best batched processor version, single run, synthetic prices.

Price: whole-grid prices for every hour

The NPU route was 4.0x, 6.9x and 18.4x faster on grids of 1,354, 2,869 and 9,241 points than HiGHS solving each hour from scratch on its best 8 cores. Against HiGHS reusing the previous hour's answer, the NPU route is slower on most grids; Covalent's chained exact finish on the processor beats that baseline 2.5x to 3.1x on the two larger grids. Baselines: HiGHS from scratch, and HiGHS hot-started. Both side by side on the [Grid What-If Desk](https://covalentnpu.com/grid-desk.html) .

One engine, many grid problems: where the chip wins on energy in one, the processor half of the same method wins on speed in another, and the scheduler picks per problem.

## Why Now, and What Comes Next

Data centers are adding always-on demand in specific pockets of the grid, which the playbook calls a persistent, structural form of congestion; wind and solar make the hour matter more; and a fast-growing share of new PCs ship with an idle NPU. Next: an outside rerun on more devices, grid design partners at operator scale, and carrying the previous hour's answer into the NPU stage so the chip route also leads against the stronger baseline. Method detail is held back until the patent is filed.

## Words Used Here

Seven terms, in plain English

Congestion

A traffic jam on the wires: a line is full, so cheap power cannot reach the buyers behind it and prices split.

Path

The two points a trader bets between. The profit is the price gap along it.

Solve

One full calculation of the grid for one hour: the cheapest legal plan plus the price at every point.

NPU

Neural processing unit: the AI chip built into new PCs, a small grid of cores.

HiGHS

The leading open-source solver for this kind of calculation, used as the yardstick.

Certificate

A check that ships with each answer: every wire legal, and prices and plan agreeing to the cent.

Baseline

What a result is measured against. Every number on this site names its baseline.

## See It Working

Try a what-if on a toy grid, then see the measured results

[Open the Desk](https://covalentnpu.com/grid-desk.html)

More: [all results](https://covalentnpu.com/results.html)  and the [investors page](https://covalentnpu.com/investors.html) .

The three questions and the quoted definition of congestion come from [Enverus](https://www.enverus.com/) , The Virtual Power Trading Playbook: A Guide to Path, Timing and Price (August 2025). Covalent is not affiliated with Enverus.
