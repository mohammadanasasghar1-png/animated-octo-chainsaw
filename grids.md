# Power Grids

> Every grid-hour certified exact on the NPU: 25,200 hours of real French demand, up to 18.4x faster and 23.9x less energy than HiGHS solving each hour from scratch.

Source: https://covalentnpu.com/grids  
Publisher: Covalent (covalentnpu.com)

Applications

Every hour certified exact on the NPU: up to 18.4x faster than HiGHS solving each hour from scratch

[See the Results](https://covalentnpu.com/results) Compare

Replay of an NPU run, Dec 29, 2026: a simple averaging rule, not the grid solver

## Solved on the NPU

Real French demand, 504 hours per grid, every hour certified exact

4.0x / 6.9x / 18.4x faster than HiGHS solving each hour from scratch

Faster on the NPU, 9,241 buses **18.4** x

vs HiGHS solving each hour from scratch on its best 8 cores, Dec 7. Dec 14 rerun: 12.7x.

Real test · 9,241 buses, 504 hours, Dec 14 rerun on the charger · lanes move at measured speed

## Less Energy on Battery

Dec 7: 5.6x / 7.6x / 19.7x less energy than HiGHS from scratch

Dec 14 repeat: 6.0x / 8.8x / 23.9x less than the same baseline

Less energy on the NPU, 9,241 buses **23.9** x

178 J against 4,252 J for 504 hours vs HiGHS from scratch, on battery, Dec 14

Real test, on battery, energy above idle · Dec 15 rough repeat (machine in use): about 6x / 12x / 26x, same baseline · figure: replay of an NPU run, Dec 29, 2026, a simple averaging rule, not the grid solver

## Fifty Weeks of Demand

France 2019: 50 weeks on each of three grids, run on the NPU

25,194 grid-hours match HiGHS, and the other 6 are proven to have no solution

Grid-hours solved, France 2019 **25,200** h

Median week on the 1,354 / 2,869 / 9,241-bus grids: 2.7x / 4.9x / 16.7x faster than HiGHS from scratch, 5.0x / 3.7x / 2.6x slower than hot-started HiGHS.

Real test, on the charger, Dec 15 · figure: replay of an NPU run, Dec 29, 2026, 32 mazes at once

## Same Method on the CPU

The chained exact finish is the CPU half of the same method

2.5x and 3.1x faster than hot-started HiGHS on the larger grids

Chained finish, 504 hours, 9,241 buses **0.86** s

Hot-started HiGHS, same session: 2.70 s

Real test · on the charger · lanes move at measured speed

## How an Hour Is Solved

Prices ripple across the tiles, an exact finish lands the answer, a certificate proves it

Full method, with a certificate you can check by hand, on the Method page

### Ripple on the NPU

Prices and flows settle tile by tile, bit-exact to a CPU copy

### Exact Finish

Lands the near-answer exactly, on the CPU

### Certificate

Optimal or proven infeasible, checked every hour

## Specifications

Faster on the NPUvs HiGHS from scratch, 9,241 buses, Dec 7

**18.4** x

Less energy on the NPUvs HiGHS from scratch, 9,241 buses, Dec 7

**19.7** x

French grid-hours on the NPU25,194 match HiGHS, 6 proven infeasible

**25,200** h

Disagreements with HiGHSFrance 2019, three grids

**0**

Less energy, Dec 14 repeatvs HiGHS from scratch, 9,241 buses

**23.9** x

Faster, chained finishvs hot-started HiGHS, 9,241 buses

**3.1** x

Largest grid testedpublic PGLib case

**9,241** buses

NPU route powerabove idle, on battery

**19–22** W

Chip

The NPU of one AI PC

Grid sizes

1,354 / 2,869 / 9,241 buses

Demand

Real French hourly load, 2019

Baseline solver

HiGHS on 8 cores, from scratch and hot-started

Number format

Integer, bit-exact

Energy method

Battery slope, net of idle

Tile memory

~64 KiB data, 16 KiB code

Test dates

Dec 6–7 and Dec 14–15, 2026

Certificate

Every hour, optimal or infeasible

Machine

One AI PC, single sessions

## Grid Setups Compared

All four solve the same 504 French hours from different starting points

|  | **HiGHS** From scratch | **Chip pipeline** NPU + CPU | **HiGHS** Hot start | **Chained finish** CPU, Covalent method |
|---|---|---|---|---|
| 1,354 buses, time | 2.9 s | 0.88 s | 0.15 s | 0.14 s |
| 2,869 buses, time | 11.8 s | 2.39 s | 2.47 s | 0.83 s |
| 9,241 buses, time | 102.6 s | 8.06 s | 2.85 s | 0.86 s |
| 1,354 buses, energy | 101 J | 16.9 J | 6.3 J | 5.4 J |
| 2,869 buses, energy | 369 J | 41.7 J | 32.3 J | 12.3 J |
| 9,241 buses, energy | 4,252 J | 178 J | 104 J | 31.5 J |

### HiGHSFrom scratch

1,354 buses, time

2.9 s

2,869 buses, time

11.8 s

9,241 buses, time

102.6 s

1,354 buses, energy

101 J

2,869 buses, energy

369 J

9,241 buses, energy

4,252 J

### Chip pipelineNPU + CPU

1,354 buses, time

0.88 s

2,869 buses, time

2.39 s

9,241 buses, time

8.06 s

1,354 buses, energy

16.9 J

2,869 buses, energy

41.7 J

9,241 buses, energy

178 J

### HiGHSHot start

1,354 buses, time

0.15 s

2,869 buses, time

2.47 s

9,241 buses, time

2.85 s

1,354 buses, energy

6.3 J

2,869 buses, energy

32.3 J

9,241 buses, energy

104 J

### Chained finishCPU, Covalent method

1,354 buses, time

0.14 s

2,869 buses, time

0.83 s

9,241 buses, time

0.86 s

1,354 buses, energy

5.4 J

2,869 buses, energy

12.3 J

9,241 buses, energy

31.5 J

The NPU route draws the least power; hot-started HiGHS, the stronger baseline, uses less energy

*One AI PC, Dec 14, 2026. Seconds on the charger, joules on battery. The chained-finish column and the 2.5x and 3.1x figures come from a separate CPU-only session, where hot-started HiGHS took 0.14 / 2.03 / 2.70 s; the other three columns come from the session with the chip running. On Dec 7 the NPU route was 18.4x faster than HiGHS from scratch on 9,241 buses; in this Dec 14 rerun HiGHS from scratch ran faster (unexplained) and the ratio was 12.7x, or 13.8x against HiGHS cold-started with its model kept. The 2,869-bus hot-start cell is the least certain. A second phase on seven other countries has started; its one miss so far, one hour in Germany, stays on the record. A rough Dec 15 battery repeat (machine in use) found the NPU route about 6x / 12x / 26x less energy than HiGHS from scratch and 1.7–1.8x more than hot-started HiGHS, all exact; the Dec 14 quiet run stays the quoted one.

## Power Grids

The full notes carry the method, the mistakes and a self-quiz.

[See the Results](https://covalentnpu.com/results)

Method detail is held back until the patent is filed.
