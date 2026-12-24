# Headlines

> Covalent daily headlines: the day’s most important results, in plain words.

Source: https://covalentnpu.com/headlines.html  
Publisher: Covalent (covalentnpu.com)

Wednesday, December 23, 2026

Each day’s most important results, newest first, in plain words

Illustration: a change rippling across tiles

## Today at Covalent

**Wednesday, December 23, 2026** Today's front page · times are New York time

Like a newspaper: each day the front page carries that day’s most important results. Tomorrow it moves down the page and new results take the top. Every number names what it is compared against.

8:20 PM ETReal test · AI PC

## [Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

Each job was one long input, about the length of a long email, and one answer. Ripple finished a job in 1.75 ms; a transformer of comparable size took 6.40 ms. On the NPU, Ripple used 52.6 mJ per job against 81.1 mJ.

Think of a job as reading a long email and answering one question about it. Covalent's design got through each job about four times as quickly, and on the NPU used about a third less energy, than the standard design behind most AI models.

Measured on one AI PC with CPU, GPU and NPU. Baseline: a standard transformer, each model on its own fastest chip for time (Ripple on the GPU, transformer on the NPU) and both on the NPU for energy. Untrained models: speed and energy only.

This compares how fast and how frugally each design does a job, not how good its answers are: both models were untrained. On short, text-message-sized jobs the two designs are about even.

[Read the full story · 2 min read →](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

#### Time per long-email-sized job, each design on its fastest chip (milliseconds, lower is better)

Transformer (on the NPU)the standard design

6.40 ms

Ripple (on the GPU)Covalent

1.75 ms

**Same job** Every model read the same long input and gave one answer, over and over, on the same machine.

**Best chip each** For time, each model ran on whichever chip was fastest for it. For energy, both ran on the NPU.

**Speed, not quality** Both models were untrained, so the test measures the cost of doing the job, not the answer.

## Earlier front pages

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
