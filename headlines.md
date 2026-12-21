# Headlines

> Covalent daily headlines: the day’s most important results, in plain words.

Source: https://covalentnpu.com/headlines.html  
Publisher: Covalent (covalentnpu.com)

Sunday, December 20, 2026

Each day’s most important results, newest first, in plain words

Illustration: a change rippling across tiles

## Today at Covalent

**Sunday, December 20, 2026** Today's front page · times are New York time

Like a newspaper: each day the front page carries that day’s most important results. Tomorrow it moves down the page and new results take the top. Every number names what it is compared against.

8:20 PM ETReal test · NPU

## [Covalent's chip scheduler now keeps its records in about 1 ms per job, down from 31 ms](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms.html)

Writing down each decision used to take longer than the job itself. After a fix found in a live run, record-keeping adds about one millisecond to each job on the NPU.

Covalent's scheduler is like a dispatcher who sends each job to one of the chips in the machine and writes every decision in a logbook. It was closing and reopening the logbook twice for every job. Now the book stays open.

Measured on the NPU and CPU of one AI PC, four Covalent language models. Baseline: the same scheduler before the fix, same machine, same day. NPU job time measured with record-keeping on and off.

One machine, one evening of runs. This makes each decision cheaper; it does not by itself make the scheduler choose better chips, which is still being tested.

[Read the full story · 2 min read →](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms.html)

#### Extra time added to each NPU job by record-keeping (milliseconds, lower is better)

Before the fixabout 31 ms extra per job

31.0%

After the fixabout 1 ms extra per job

1.0%

**Keep the logbook open** The record file is opened once and kept open, instead of being opened twice for every job.

**Remember what was just written** The scheduler keeps its own newest entries in memory rather than reading them back from the file.

**Share safely** The chips' timing notes are shared under a lock, which removed a crash seen when two chips worked at once.

## Earlier front pages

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
