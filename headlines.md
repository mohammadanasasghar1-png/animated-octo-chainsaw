# Headlines

> Covalent daily headlines: the day’s most important results, in plain words.

Source: https://covalentnpu.com/headlines.html  
Publisher: Covalent (covalentnpu.com)

Thursday, December 24, 2026

Each day’s most important results, newest first, in plain words

Illustration: a change rippling across tiles

## Today at Covalent

**Thursday, December 24, 2026** Today's front page · times are New York time

Like a newspaper: each day the front page carries that day’s most important results. Tomorrow it moves down the page and new results take the top. Every number names what it is compared against.

8:20 PM ETReal test · public benchmark

## [Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)

Given the same training, Ripple judged 83.6% of 25,000 unseen movie reviews correctly against 63.9% for a transformer, ran 3.7 times faster on an AI PC and used about 1.5 times less energy on the NPU.

Long reading jobs, such as judging a long email, are what the transformer was built for. Among small models of the same size, Covalent's designs get more answers right, sooner, on less energy.

Baseline: a standard transformer of comparable size. Accuracy: Long Range Arena text task, 1,024-character IMDb reviews, 25,000 unseen test reviews, same 22,500 training reviews for every model, average of 3 runs, server processor. Speed and energy: one AI PC, each model on its fastest chip for time, both on the NPU for energy.

A weight class, not an open contest: these are small models of equal size. Reviews were cut to 1,024 characters, not the official 4,000. The edge grows with the length of the job; on text-message-sized jobs the designs are about even.

[Read the full story · 4 min read →](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)

#### Unseen movie reviews judged correctly at equal training (25,000 test reviews, average of 3 runs)

Ripple (Covalent)433 thousand weights

83.6%

Lattice (Covalent)100 thousand weights

82.6%

Transformer695 thousand weights

63.9%

Coin flipguessing

50.0%

**More right** At equal training, 84 in 100 reviews judged right, against 64 for the transformer.

**Sooner** 3.7 times faster per long job on an AI PC; up to 9.4 times on longer jobs on a server.

**On less energy** About 1.5 times less energy per long job on the NPU.

10:00 PM ETReal test · grid congestion

### [Covalent's grid solver clears congestion cases 17 times faster by skipping lines that can't overload](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster.html)

On a public 1,576-bus grid, the same processor went from 1.86 to 0.108 milliseconds per case and landed 5.5 times closer to the best possible answer. On the NPU, the solver beat the AI PC's graphics chip at every grid size tested.

#### Time per congestion case, 1,576-bus grid, same processor (1,080 cases, best of 5)

Before: every line checkedall 2,427 line limits

1.86 ms

After: only lines that can overload132 line limits

0.108 ms

Busy power lines force grid operators to switch on costlier, dirtier plants. Covalent's solver now settles 1,080 what-if cases in about a tenth of a second, and proves how close each answer is to the best one.

This times Covalent's own solving step on the phase-shifter task Google DeepMind described in December 2026. It is not a head-to-head with Google's model, whose test cases are not public. The processor stayed faster than the NPU on the trimmed problems.

[Read the full story · 4 min read →](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster.html)

## Earlier front pages

Wednesday, December 23, 2026

Real test · AI PC

### [Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

Each job was one long input, about the length of a long email, and one answer. Ripple finished a job in 1.75 ms; a transformer of comparable size took 6.40 ms. On the NPU, Ripple used 52.6 mJ per job against 81.1 mJ. [Read the story →](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

Tuesday, December 22, 2026

Real test · scheduler

### [Covalent's main library now records each scheduling decision in 0.15 ms, down from 4.0 ms](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library.html)

An internal audit of Covalent's own software found where the scheduler wasted time. The fixes are now in the main version of the library, with new tests that run eight threads at once. [Read the story →](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library.html)

Monday, December 21, 2026

Real test · public benchmark

### [Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes.html)

On the text task of Long Range Arena, a standard test of reading long inputs, Ripple scored 78.3% and Lattice 72.3%. A transformer given the same 30 minutes on the same processor scored 58.5%. [Read the story →](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes.html)

Sunday, December 20, 2026

Real test · NPU

### [Covalent's chip scheduler now keeps its records in about 1 ms per job, down from 31 ms](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms.html)

Writing down each decision used to take longer than the job itself. After a fix found in a live run, record-keeping adds about one millisecond to each job on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms.html)

Thursday, December 17, 2026

Real test · public benchmark

### [Fixing only the one wrong part of an answer lifts accuracy to 73.8% on a public benchmark](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark.html)

Most wrong answers had just one wrong piece. Covalent now scores each piece of an answer separately and replaces only the weak one, instead of throwing the whole answer away. [Read the story →](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark.html)

Wednesday, December 16, 2026

Real test · AI models

### [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html)

Covalent wrote its own small AI models from scratch, shaped like the NPU chip itself, and ran them on the same benchmark as a standard model of the same size. All three new architectures passed comfortably; the standard design scored well below them. [Read the story →](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html)

Tuesday, December 15, 2026

Real test · power grids

### 23,856 hours of real French electricity demand solved on the NPU, every answer exact

The grid sweep finished with zero disagreements against HiGHS: 2.7x / 4.9x / 17x faster than HiGHS solving each hour from scratch, on three grid sizes. [Grids →](https://covalentnpu.com/grids.html)

Monday, December 14, 2026

Real test · batteries

### 10,000 battery charge plans at once on the NPU, at 2.5x less energy than the best batched CPU

2.85 microjoules per schedule, compared with 7.05 on the best batched CPU, at 0.7x its speed. Same day: grid energy rerun, 6.0x / 8.8x / 23.9x less than HiGHS from scratch. [Battery →](https://covalentnpu.com/battery.html)

Monday, December 7, 2026

Real test · power grids

### Real French demand on the NPU: up to 18.4x faster and 19.7x less energy

4.0x / 6.9x / 18.4x faster than HiGHS solving each hour from scratch on its best 8 cores; every hour certified exact. [Results →](https://covalentnpu.com/results.html)

All results are real tests measured in-house on the NPU of an AI PC, December 2026. Method detail is held back until the patent is filed.
