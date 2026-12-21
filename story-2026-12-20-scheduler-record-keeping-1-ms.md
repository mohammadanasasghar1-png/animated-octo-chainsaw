# Covalent's chip scheduler now keeps its records in about 1 ms per job, down from 31 ms

> Covalent's scheduler for CPU, GPU and NPU now records each placement decision in about 1 ms per NPU job, down from about 31 ms before the fix, measured on the same machine the same day, with no jobs lost.

Source: https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Sunday, December 20, 2026 › Real test · NPU

Real test · NPU

**Covalent**  · 8:20 PM ET, Sunday, December 20, 2026 (New York) · 2 min read

## Abstract

AI PCs now ship with three kinds of chip, CPU, GPU and NPU, and the NPU is the cheapest place to run small AI jobs: one question to a Covalent small language model takes it 8 to 13 ms. Using all three chips well takes a scheduler that decides where each job runs and records every decision so its choices can be checked, but that record is only useful if it costs far less than the work it records. In a live run on the NPU it did not: logging added about 31 ms to every NPU job, because the log file was opened and closed twice per job. Covalent presents a revised scheduler log that stays open for the whole session and keeps its newest entries in memory, so recording a decision costs one write to an open file instead of two file openings. Compared with the same scheduler before the fix, on the same machine the same day, record-keeping fell from about 31 ms to about 1 ms per NPU job, from two to four times the job's own time to roughly a tenth of it, with no jobs lost. Together with a December 18 fix that cut one decision from 245 ms to 1.6 ms on a 50,000-line log (measured on a server processor), the cost of checking the scheduler's choices now stays small and flat as use grows.

Covalent's scheduler, the software that decides which chip runs each job, now adds about 1 millisecond of record-keeping to each NPU job, down from about 31 milliseconds. A single question to one of Covalent's small language models takes the NPU 8 to 13 milliseconds, so the paperwork had been costing two to four times the work. Now it costs roughly a tenth.

| NPU job time, same machine | Logging off | Logging on |
|---|---|---|
| Before the fix | 5 to 14 ms | 45 to 50 ms |
| After the fix | 8 to 13 ms | 9 to 14 ms |

## What changed

The scheduler logs which chip it picked, why, and how long the job took, so its choices can be checked later. It used to open the log file, write a line, close it and reopen it to read the line back, about 16 milliseconds per opening, twice per job. The log now stays open for the session and recent entries are kept in memory. The same run exposed a crash when two chips updated their timing notes at once; those notes are now shared under a lock. No jobs were lost after the fix.

## The second fix of this kind in four days

On December 18 a review found that the scheduler re-read its whole log before every decision, so it slowed as the log grew. On a standard server processor one decision took 2.0 milliseconds with an empty log and 245 milliseconds with 50,000 lines; after that fix, 1.6 milliseconds at every size. Together the two fixes mean record-keeping no longer grows with use or outweighs the work it records.

## What is not proven yet

This speeds up the scheduler's own bookkeeping, not the models. It was measured on one machine over one evening. It does not show that the scheduler picks chips more cleverly: Covalent's newer rules for choosing between the NPU and the CPU are still being tested on the hardware and so far have not beaten running everything on the NPU. No claim is made about them here.

### Key numbers

Record-keeping per NPU job, before

about 31 ms

Record-keeping per NPU job, after

about 1 ms

NPU job, logging off

8 to 13 ms

Jobs lost after the fix

0

One decision with a 50,000-line log, Dec 18 fix

245 ms to 1.6 ms

### Words used here

NPU

Neural processing unit: the low-power AI chip built into new PCs.

Scheduler

Software that decides which chip runs each job.

Log

A running record of every decision, used to check choices later.

Millisecond (ms)

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Sunday, December 20, 2026
