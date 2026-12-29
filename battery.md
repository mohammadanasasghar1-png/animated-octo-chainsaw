# Battery Scheduling

> 10,000 exact battery charge plans at once on the NPU, at 2.5x less energy per plan than the best batched CPU version.

Source: https://covalentnpu.com/battery  
Publisher: Covalent (covalentnpu.com)

Applications

10,000 charge plans at once, each one exact, at 2.5x less energy than the best batched CPU

[See the Results](https://covalentnpu.com/results) Specifications

Replay of an NPU run, Dec 29, 2026: the shortest way through a maze

## Low Energy

Energy per schedule on the NPU **2.85** µJ

Best batched CPU: 7.05 µJ, so 2.5x less energy at 0.7x the speed

Real test, on battery, single run, synthetic prices · figure illustrates the min-plus sweep

## Exact

Each price scenario is a 96 × 32 grid of time and charge level

The cheapest path through it is the best plan, and every schedule matches the CPU answer

Replay of an NPU run, Dec 29, 2026: the shortest way through a maze

## Batched

10,000 schedules in 2.35 ms on the charger, eight per tile across 32 tiles

Replay of an NPU run, Dec 29, 2026: 32 mazes at once

## Technical Specifications

- Schedules per batch **10,000**
- Batch time, NPU, on the charger **2.35 ms**
- Per tile **8 schedules**
- Energy per schedule, NPU **2.85 µJ**
- Energy per schedule, CPU **7.05 µJ**
- Problem size **96 × 32 cells**
- NPU power **6.7 W above idle**
- CPU power **23–30 W above idle**
- Answers **All exact**

Real test on battery, Dec 14, 2026. Single run, synthetic prices.

Baseline: the best batched CPU version, which is 1.4x faster than the NPU on battery.

## Two Baselines, Both Shown

### Dec 6

vs numba, 16 threads

Energy

6.6x less (3.0 vs 20.1 µJ)

Speed

2.9x faster than numba, real CAISO prices

Status

Updated by a stronger baseline

### Dec 14

vs best batched CPU

Energy

2.5x less (2.85 vs 7.05 µJ)

Speed

0.7x the CPU speed on battery, 0.87x on the charger

Status

Current claim

### Still Open

What would firm it up

Prices

Real prices against the batched baseline

Runs

Repeat battery sessions

*Synthetic prices and one battery session. The Dec 6 real-price runs used the older numba baseline.

## Battery Scheduling

The cleanest NPU win so far: less energy for the same exact answers.

[See the Results](https://covalentnpu.com/results)

Method detail is held back until the patent is filed.
