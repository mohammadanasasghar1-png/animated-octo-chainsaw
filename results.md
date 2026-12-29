# Results

> Every Covalent test result in date order, wins, ties and losses alike, each against its own baseline.

Source: https://covalentnpu.com/results  
Publisher: Covalent (covalentnpu.com)

Results log

Wins, ties and losses, each against its own baseline

Replay of an NPU run, Dec 29, 2026: 32 mazes at once

Latest result

## From the Work Log

[

**Grid sweep** Real test

**Grid sweep**  · December 15, 2026

### France 2019, week by week: 25,200 grid-hours, zero disagreements with HiGHS

See the sweep →

](https://covalentnpu.com/grids#year)

### NPU energy repeat on battery

About 6x / 12x / 26x less energy than HiGHS from scratch on 1,354 / 2,869 / 9,241 buses, and 1.7–1.8x more than hot-started HiGHS. All exact. Rough: the machine was in use, so the Dec 14 run stays the quoted one. Real test.

December 15, 2026

### People grid on the NPU: exact, not faster

Six queries ran bit-exact on the chip at 75 ms each. HiGHS on the CPU takes 63 to 71 ms. Real test.

December 15, 2026

### People-network ripple: a loss

NPU 252 ms and not exact. Plain Dijkstra takes 13 ms. Real test.

December 15, 2026

### Outage screening: 1.8x less energy than the tuned CPU

NPU 0.082 J per hour against 0.145 J on the tuned CPU, which is 2.2x faster. Real test, on battery.

December 14, 2026

### Grid energy on battery

Chip pipeline 16.9 / 41.7 / 178 J. Hot-started HiGHS 6.3 / 32.3 / 104 J. HiGHS from scratch 101 / 369 / 4,252 J. Real test.

December 14, 2026

### Markets: futures and FX added

Opening direction on strong-signal days: Taiwan 93%, Japan 92%, Korea 91%, Australia 90%, US 85%. Placebo 55–71%. Real test on public data.

December 14, 2026

### Battery: baseline updated

Against the best batched CPU the NPU uses 2.5x less energy at 0.7x the speed. Real test, on battery.

December 14, 2026

### Real French demand on the NPU

504 hours per grid, every hour certified: 4.0x / 6.9x / 18.4x faster than HiGHS from scratch on its best 8 cores. Real test, on the charger.

December 7, 2026

### NPU energy on real demand

5.6x / 7.6x / 19.7x less energy per hour than HiGHS from scratch on 1,354 / 2,869 / 9,241 buses. Real test, on battery.

December 7, 2026

### 9,241-bus grid: 14.7x less energy than HiGHS

0.48 J vs 7.0 J per exact answer, and 13.6x faster than HiGHS from scratch on 8 cores. Synthetic demand. Real test, on battery.

December 7, 2026

### Public PGLib grids on the NPU

3.0x to 3.7x less energy and 2.3x to 2.9x faster than HiGHS from scratch on 8 cores, all exact. Real test, on battery.

December 6, 2026

### Battery: 6.6x less energy than compiled CPU

NPU vs compiled CPU (numba, 16 threads), same answers; 2.1x faster on synthetic prices and 2.9x on 7,630 real CAISO days. Updated on Dec 14 by a stronger baseline. Real test, on battery.

December 6, 2026
