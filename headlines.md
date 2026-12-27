# Headlines

> Covalent daily headlines: the day’s most important results, in plain words.

Source: https://covalentnpu.com/headlines.html  
Publisher: Covalent (covalentnpu.com)

Sunday, December 27, 2026

Each day’s most important results, newest first, in plain words

Illustration: a change rippling across tiles

## Today at Covalent

**Sunday, December 27, 2026** Today's front page · times are New York time

Like a newspaper: each day the front page carries that day’s most important results. Tomorrow it moves down the page and new results take the top. Every number names what it is compared against.

3:40 PM ETReal test · drafting in one step

## [Covalent's Ripple drafts 64 characters in one step, guessing the next few better than a transformer](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step.html)

Writing 64 characters of Wikipedia text in one pass took Ripple 2.4 milliseconds, against 129 for 64 one-character passes, and its guesses were sharper than a same-size transformer's: 3.27 bits of doubt on the first drafted character against 3.80. Each pass is cheaper too, because Ripple's work grows with the length of the text, n, while a transformer's grows with n².

Ripple can write a short sentence in one go instead of one character at a time, and its nearest guesses are better than a transformer's. Underneath, a transformer's work quadruples when the text doubles; Ripple's only doubles, so the longer the text, the further ahead Ripple gets.

Baseline: a transformer of the same width, trained on the same 64,000 Wikipedia passages in the same order, on one server processor core. Yardstick: knowing only how common each character is, 5.05 bits.

A software-layer result from one training run per design on a server processor; no NPU result is claimed. Speed was timed with untrained models, one text at a time.

[Read the full story · 6 min read →](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step.html)

#### Doubt about the first character of a 64-character draft (bits per character, lower is better)

Transformersame width, same training

3.80 bits

Lattice (Covalent)

3.34 bits

Ripple (Covalent)sharpest first guess

3.27 bits

**One step** 64 characters in 2.4 ms instead of 129 ms over 64 steps, 54 times quicker.

**Sharper near guesses** First drafted character: 3.27 bits of doubt against 3.80 for the transformer.

**Better one at a time** 2.33 bits per character against 2.48 in ordinary writing.

## Earlier front pages

Saturday, December 26, 2026

Real test · email as a graph

### [Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph.html)

Ripple read 2,346 email threads and 1,040 people in 25 milliseconds, against 193 for a full transformer, and named more hidden topics in every run. Turned into a graph, the same mailbox put the right email in the top five for 23 of 24 questions, against 10 for ordinary mail search. [Read the story →](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph.html)

Friday, December 25, 2026

Real test · electricity markets

### [Cheapest for Whom? Four Questions Behind Every Electricity Market](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions.html)

The goal, local power, trading with neighbors and battery timing decide what residents pay for electricity. Nevada shows how the four questions work. [Read the story →](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions.html)  [Also that day: 25% less error than a transformer on a public power-flow benchmark →](https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error.html)

Thursday, December 24, 2026

Real test · public benchmark

### [Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)

Given the same training, Ripple judged 83.6% of 25,000 unseen movie reviews correctly against 63.9% for a transformer, ran 3.7 times faster on an AI PC and used about 1.5 times less energy on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)  [Also that day: grid solver clears congestion cases 17 times faster →](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster.html)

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
