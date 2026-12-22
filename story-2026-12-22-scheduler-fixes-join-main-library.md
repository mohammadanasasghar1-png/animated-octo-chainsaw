# Covalent's main library now records each scheduling decision in 0.15 ms, down from 4.0 ms

> Fixes found by an internal audit are now in the main version of Covalent's library: each scheduling decision is recorded in 0.15 ms instead of 4.0 ms, and the time no longer grows with the log.

Source: https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Tuesday, December 22, 2026 › Real test · scheduler

Real test · scheduler

**Covalent**  · 8:20 PM ET, Tuesday, December 22, 2026 (New York) · 3 min read

## Abstract

Covalent's scheduler sends each AI job to the NPU, CPU or GPU of a computer and writes every decision to a log, so later choices can learn from earlier ones. A December 18 audit found that the main version re-read the whole log before every job, so each decision got slower as the log grew, and a live run on December 20 showed that opening the log file was itself slow on an AI PC. Covalent presents Chip Layer 4.5, now merged into the main library, which reads the log once, keeps the file open, and lets chips running side by side share their timing notes safely. On 2,000 scheduled jobs, with the log growing from 20 to 2,020 lines, the median record-keeping time per job fell from 4.0 ms to 0.15 ms compared with the previous main version on the same server processor, with no file openings during the run instead of two per job. With 50,000 lines in the log, one question to the Ripple language model through the scheduler now takes 1.2 ms, the same as with an empty log, compared with 219 ms for the previous version. Six new tests, one of them running eight threads at once with 150 jobs each, pass on the merged version; four of the six failed on the first audit build.

The main version of Covalent's software library now records each scheduling decision in a median of 0.15 milliseconds, compared with 4.0 milliseconds for the previous main version, measured on the same 2,000 jobs and the same server processor. The old version read its whole decision log again before every job, so the more it had learned, the slower it got. The new one reads the log once and keeps the file open.

| 2,000 jobs, log growing 20 to 2,020 lines | Median per job | Slowest 5% | File openings per job |
|---|---|---|---|
| Previous main version (4.4) | 4.05 ms | 7.70 ms | 2 |
| First audit build | 0.17 ms | 0.22 ms | 2 |
| Main version now (4.5) | 0.15 ms | 0.19 ms | 0 |

## Flat as the log grows

A second test on the merged version measured one question to Covalent's Ripple language model, sent through the scheduler, with logs of different sizes on the same server the same day. The previous main version took 1.5 ms with an empty log, 4.6 ms with 1,000 lines, 35 ms with 10,000 and 219 ms with 50,000. The main version now takes 1.2 ms at every size. The log is read once when a program starts, which takes 189 ms for 50,000 lines.

| Lines in the log | Previous main version | Main version now |
|---|---|---|
| 0 | 1.5 ms | 1.2 ms |
| 1,000 | 4.6 ms | 1.2 ms |
| 10,000 | 35 ms | 1.2 ms |
| 50,000 | 219 ms | 1.2 ms |

## Why it matters on an AI PC

On the server used here, opening a file costs a few millionths of a second, so most of the gain comes from no longer re-reading the log. On an AI PC, opening the same file took about 16 milliseconds, which is why the December 20 live run saw record-keeping fall from about 31 milliseconds per job to about 1 millisecond. Both fixes are now in one version.

## What the live run added

Reading the log once was not the whole story on an AI PC: the first audit build still opened the file twice per job and could crash when two chips wrote at once. The December 20 live run found both faults, and their fixes are carried into today's merge, with six new tests, including eight threads running at once, of which the first build failed four.

## How it was measured

The first test uses stand-in chips that answer instantly, so it shows record-keeping alone. The second runs the real Ripple model on the same 4-core server processor, so its times include the model's own work, a little under 1 ms. One limit seen on the server: if the log file is deleted while a program is running, the program keeps writing to the deleted file until it restarts.

### Key numbers

Per job, previous main version

4.05 ms

Per job, main version now

0.15 ms

One question, 50,000-line log, before

219 ms

One question, 50,000-line log, now

1.2 ms

New tests passing

6 of 6

### Words used here

Scheduler

Software that decides which chip runs each job.

Log

A running record of every decision, used to learn from past choices.

Main version

The current version of Covalent's private software library.

Millisecond (ms)

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Tuesday, December 22, 2026
