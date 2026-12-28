# Today at Covalent

> Covalent (covalentnpu.com) solves grid problems on the NPU, the AI chip in new PCs. The front page carries each day's most important test result, newest first, with what it is compared against.

Source: https://covalentnpu.com/  
Publisher: Covalent (covalentnpu.com)

**Monday, December 28, 2026** Today's front page · times are New York time

Covalent solves grid problems on the NPU, the AI chip in new PCs. [What Covalent does →](https://covalentnpu.com/overview) [For investors →](https://covalentnpu.com/investors)

6:00 PM ETReal test · NPU

## [On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)

On the NPU of one AI PC, Ripple read a 2,048-character text in 6.51 milliseconds; a transformer of the same width took 26.27 on the same chip. Of the three chips in the PC, the NPU was Ripple's fastest at that length. On short texts the two designs were close, with the transformer slightly ahead.

An AI PC has a chip built for AI, the NPU. Given a text of about 350 words, Covalent's design got through four in the time the standard design needed for one, on that same chip.

Baseline: a transformer of the same width, on the same NPU, reading the same 2,048-character text, one text at a time, the two designs taking turns.

An NPU result from one run on one AI PC. Times by length were measured with untrained models, so they show the cost of reading, not the quality of answers. Energy was not measured in this run.

[Read the full story · 5 min read →](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)

#### Time to read one text on the NPU (milliseconds, lower is better)

Transformer, 2,048 charactersthe standard design

26.27 ms

Ripple, 2,048 characters (Covalent)4.0 times faster

6.51 ms

Transformer, 1,024 characters

5.89 ms

Ripple, 1,024 characters (Covalent)1.3 times faster

4.39 ms

**Same chip, same text** Both designs ran on the NPU of one AI PC, taking turns, against each other.

**The lead grows with length** 1.3 times at 1,024 characters, 4.0 times at 2,048.

**Same answers on the NPU** Ripple's top guess matched the processor's on 98.1% of 4,800 characters.

## Earlier front pages

Sunday, December 27, 2026

Real test · n against n²

### [Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)

A transformer compares every character with every other, so its work grows with the square of a text's length, n²; Ripple's grows with n. On one server processor core that put Ripple 3.6 times ahead at 1,024 characters and 9.4 times at 2,048. Ripple also drafted 64 characters of Wikipedia text in one 2.4-millisecond pass, with sharper first guesses than a same-size transformer: 3.27 bits of doubt against 3.80. [Read the story →](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)

Saturday, December 26, 2026

Real test · email as a graph

### [Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)

Ripple read 2,346 email threads and 1,040 people in 25 milliseconds, against 193 for a full transformer, and named more hidden topics in every run. Turned into a graph, the same mailbox put the right email in the top five for 23 of 24 questions, against 10 for ordinary mail search. [Read the story →](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)

Friday, December 25, 2026

Real test · electricity markets

### [Cheapest for Whom? Four Questions Behind Every Electricity Market](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions)

The goal, local power, trading with neighbors and battery timing decide what residents pay for electricity. Nevada shows how the four questions work. [Read the story →](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions)  [Also that day: 25% less error than a transformer on a public power-flow benchmark →](https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error)

Thursday, December 24, 2026

Real test · public benchmark

### [Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs)

Given the same training, Ripple judged 83.6% of 25,000 unseen movie reviews correctly against 63.9% for a transformer, ran 3.7 times faster on an AI PC and used about 1.5 times less energy on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs)  [Also that day: grid solver clears congestion cases 17 times faster →](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster)

Wednesday, December 23, 2026

Real test · AI PC

### [Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy)

Each job was one long input, about the length of a long email, and one answer. Ripple finished a job in 1.75 ms; a transformer of comparable size took 6.40 ms. On the NPU, Ripple used 52.6 mJ per job against 81.1 mJ. [Read the story →](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy)

Tuesday, December 22, 2026

Real test · scheduler

### [Covalent's main library now records each scheduling decision in 0.15 ms, down from 4.0 ms](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library)

An internal audit of Covalent's own software found where the scheduler wasted time. The fixes are now in the main version of the library, with new tests that run eight threads at once. [Read the story →](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library)

Monday, December 21, 2026

Real test · public benchmark

### [Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes)

On the text task of Long Range Arena, a standard test of reading long inputs, Ripple scored 78.3% and Lattice 72.3%. A transformer given the same 30 minutes on the same processor scored 58.5%. [Read the story →](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes)

Sunday, December 20, 2026

Real test · NPU

### [Covalent's chip scheduler now keeps its records in about 1 ms per job, down from 31 ms](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms)

Writing down each decision used to take longer than the job itself. After a fix found in a live run, record-keeping adds about one millisecond to each job on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms)

Thursday, December 17, 2026

Real test · public benchmark

### [Fixing only the one wrong part of an answer lifts accuracy to 73.8% on a public benchmark](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark)

Most wrong answers had just one wrong piece. Covalent now scores each piece of an answer separately and replaces only the weak one, instead of throwing the whole answer away. [Read the story →](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark)

Wednesday, December 16, 2026

Real test · AI models

### [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures)

Covalent wrote its own small AI models from scratch, shaped like the NPU chip itself, and ran them on the same benchmark as a standard model of the same size. All three new architectures passed comfortably; the standard design scored well below them. [Read the story →](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures)

Tuesday, December 15, 2026

Real test · power grids

### 23,856 hours of real French electricity demand solved on the NPU, every answer exact

The grid sweep finished with zero disagreements against HiGHS: 2.7x / 4.9x / 17x faster than HiGHS solving each hour from scratch, on three grid sizes. [Grids →](https://covalentnpu.com/grids)

Monday, December 14, 2026

Real test · batteries

### 10,000 battery charge plans at once on the NPU, at 2.5x less energy than the best batched CPU

2.85 microjoules per schedule, compared with 7.05 on the best batched CPU, at 0.7x its speed. Same day: grid energy rerun, 6.0x / 8.8x / 23.9x less than HiGHS from scratch. [Battery →](https://covalentnpu.com/battery)

Monday, December 7, 2026

Real test · power grids

### Real French demand on the NPU: up to 18.4x faster and 19.7x less energy

4.0x / 6.9x / 18.4x faster than HiGHS solving each hour from scratch on its best 8 cores; every hour certified exact. [Results →](https://covalentnpu.com/results)

All results are real tests measured in-house on the NPU of an AI PC, December 2026. Method detail is held back until the patent is filed.
