# Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark

> Given the same 30 minutes on the same processor, Covalent's Ripple model classified 78.3% of long movie reviews correctly on a standard benchmark, compared with 58.5% for a transformer of similar size.

Source: https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Monday, December 21, 2026 › Real test · public benchmark

Real test · public benchmark

**Covalent**  · 8:20 PM ET, Monday, December 21, 2026 (New York) · 2 min read

## Abstract

Small AI models that run on the NPU of an AI PC must learn quickly and read long inputs cheaply, and the standard design, the transformer, grows slow as inputs get longer because every letter looks at every other letter. Long Range Arena is the standard public test of this ability. Covalent ran its two smallest designs, Ripple and Lattice, on three standard benchmarks with time held constant: every model, including a transformer of similar size, got the same 30 minutes on one processor core. On the Long Range Arena text task, Ripple classified 78.3% of movie reviews correctly and Lattice 72.3%, compared with 58.5% for the transformer, which completed only 307 training steps in the time Ripple completed 845. On enwik8, a standard compression test of Wikipedia text, Ripple needed 2.12 bits per letter, compared with 2.20 for the transformer and 2.39 for the xz compressor. On ListOps, a test of nested arithmetic, no model beat guessing in 30 minutes. Within a fixed time budget, the Ripple design learns more per minute than a transformer of its size.

Covalent's Ripple model classified 78.3% of 5,000 long movie reviews correctly on the text task of Long Range Arena, a public benchmark for reading long inputs, after 30 minutes of training. A transformer of similar size, trained for the same 30 minutes on the same processor, reached 58.5%. Covalent's smaller Lattice model, with a quarter of Ripple's weights, reached 72.3%.

| Standard benchmark, 30 minutes each | Ripple | Lattice | Transformer |
|---|---|---|---|
| Long Range Arena text (accuracy, higher is better) | 78.3% | 72.3% | 58.5% |
| enwik8 (bits per letter, lower is better) | 2.12 | 2.54 | 2.20 |
| ListOps (accuracy; guessing = 17.7%) | 17.7% | 16.3% | 16.8% |
| Weights (size), text task | 433 thousand | 100 thousand | 695 thousand |

## Why time was held constant

Covalent compares models on a fixed time budget, because time and electricity are what a chip owner pays for. In 30 minutes Ripple completed 845 training steps and the transformer 307: the transformer spends more of each minute comparing every letter with every other letter. That is the gap the benchmark measures, and the reason Covalent's designs exist.

## The other two benchmarks

On enwik8, the first million letters of a standard Wikipedia test set, Ripple predicted the next letter well enough to need 2.12 bits per letter, compared with 2.20 for the transformer. Ordinary file compressors on the same text need 2.39 (xz) and 2.91 (gzip). Lattice, the smallest model, needed 2.54. On ListOps, which asks for the answer to nested sums and minimums, all three models stayed at guessing level after 30 minutes; nobody learned it.

## How fair was it

These runs used a standard server processor. Reviews were cut to 1,024 letters instead of the official 4,000 and scored on a 5,000-review subset, and ListOps was generated with the published recipe rather than taken from the released file, so the scores are not comparable to published leaderboards, where the best systems reach about 90% on the text task after hours on large graphics chips. Each model ran once, and during the text task other jobs shared the machine. The comparison that holds is the one inside this run: same time, same processor, same data.

### Key numbers

Ripple, text task

78.3%

Lattice, text task

72.3%

Transformer, same 30 minutes

58.5%

Training steps in 30 min, Ripple vs transformer

845 and 307

Ripple on enwik8

2.12 bits per letter

### Words used here

Long Range Arena

A public set of benchmarks, from 2020, for models that read long inputs.

Transformer

The standard design behind most AI models today.

enwik8

A standard test: predict the next letter of Wikipedia text.

Bits per letter

How much space the model needs per letter; lower means it predicts better.

Weights

The numbers a model learns; a rough measure of its size.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Covalent's grid solver now gives certified answers on 57 of 65 public test grids, up from 42](https://covalentnpu.com/story-2026-12-21-grid-solver-57-of-65-public-grids.html) 8:20 PM ET · 1 min read
- [Four copies of a Covalent model on four cores now keep 85% of a straight four-fold gain, up from 24%](https://covalentnpu.com/story-2026-12-21-four-copies-85-percent.html) 8:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Monday, December 21, 2026
