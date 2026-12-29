# Outage Screening

> Every single-line outage on a 9,241-bus grid checked every hour on the NPU: 0 of 162,000 true overloads missed, 1.8x less energy than tuned CPU code.

Source: https://covalentnpu.com/screening  
Publisher: Covalent (covalentnpu.com)

Applications

Every single-line outage checked, every hour, on the NPU

Replay of an NPU run, Dec 29, 2026: 32 mazes at once

## Built for the Tiles

### Every Line, Every Hour

Each hour, the screen asks what happens if any one line fails. On the 9,241-bus grid over 496 hours that is 8.1 million outage-hours.

- 9,241 buses
- 496 hours
- 8.1 million checks

### Nothing Missed

The screen returns a sure count and a maybe count for each case. It missed none of the 162,000 true overloads and left 644 cases unsure, flagged for a full check.

- 0 missed
- 644 unsure
- 1% tolerance

### Bit-Exact on the Chip

All 15.9 million counts from the chip match the integer reference, bit for bit.

- Integer
- 15.9 million counts

The figures on this page replay NPU runs of mazes and an averaging rule, not outage checks.

## One Screening Pass

Four steps, the same every hour


### Load the Hour

Line flows for the hour go to the tiles


### Fail Each Line

Every single-line outage is applied in turn


### Count Overloads

Sure and maybe counts come back per case


### Flag the Unsure

The few unsure cases are flagged for a full check

## Energy per Hour Screened

Against the original CPU code the gap was about 3x (0.079 vs 0.238 J). The CPU code was then tuned with the same care, which is a gain for the method, and the comparison was updated.

Real test, on battery, Dec 14, 2026. Energy above idle. One session per comparison.

**0.082** J

on the NPU. Tuned CPU, 16 threads: 0.145 J, so 1.8x less energy than the tuned CPU, which is 2.2x faster.

## Technical Specifications

Grid

9,241 buses

Hours screened

496

Outage-hours

8.1 million

NPU

8.0 ms per hour

10.3 W above idle

0.082 J per hour

Tuned CPU, 16 threads

3.6 ms per hour

40.5 W above idle

0.145 J per hour

Tuned CPU, 8 threads

4.7 ms per hour

0.187 J per hour

Whole system

About 1.3x less energy vs the tuned CPU

[See the Results](https://covalentnpu.com/results)
