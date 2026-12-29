# About

> About Covalent: STEM AI for hard problems, built on XUDA for the NPU, its working rules (fair baselines, labelled results) and where the baseline is stronger.

Source: https://covalentnpu.com/about  
Publisher: Covalent (covalentnpu.com)

Company

Replay of an NPU run, Dec 29, 2026: a maze, a wave and an averaging rule

## About Covalent

Covalent builds STEM AI for hard problems, starting with power grids, battery scheduling, outage screening and markets. It is built on XUDA, our software for the NPU, the AI chip in new PCs. Economics counts as STEM here. The name Covalent means neighbours sharing a bond, the way each tile works with the tiles beside it.

One founder and a team of AI agents ran every test on this site between December 4 and December 15, 2026, on the NPU of an AI PC.

### Working Rules

Fair Baselines

Every tuning fix goes to the baseline too.

Real Test or Analogy

Each result says which one it is.

NPU First

CPU gains from the method count, and the NPU is the differentiator.

## Where the Baseline Is Stronger

Hourly grid solves: against HiGHS solving each hour from scratch the NPU route wins on every grid, on speed and energy. Against HiGHS reusing the previous hour's answer, the NPU route is slower on two of three grids and uses 1.3x to 2.7x more energy; there the chained exact finish, the CPU half of the method, wins.

People network: the first try, with one style, took 252 ms and was not exact, against 13 ms for plain Dijkstra. The later tile LP run was bit-exact at 75 ms per query, against 63 to 71 ms for HiGHS.

Unit commitment is a tie with HiGHS. On mazes, CPU search wins.

Most energy figures come from single battery sessions and still need repeats and an outside rerun on more devices.

[See the Results](https://covalentnpu.com/results)
