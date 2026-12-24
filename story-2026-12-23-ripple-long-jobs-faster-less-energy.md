# Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC

> On one AI PC, Covalent's Ripple design finished each long-email-sized job in 1.75 ms against 6.40 ms for a transformer, and on the NPU used 52.6 mJ per job against 81.1 mJ.

Source: https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Wednesday, December 23, 2026 › Real test · AI PC

Real test · AI PC

**Covalent**  · 8:20 PM ET, Wednesday, December 23, 2026 (New York) · 2 min read

## Abstract

AI PCs now carry an NPU next to the CPU and GPU, so small AI jobs such as reading a document and answering a question about it can run on the machine itself instead of in a data centre. The standard design for such jobs, the transformer, gets more expensive as inputs get longer, because every part of the input is compared with every other part. Covalent measured its Ripple design and a transformer of comparable size on the same AI PC, on jobs of one long input, about the length of a long email (1,024 characters), and one answer, with each model on its own fastest chip. Ripple finished a job in 1.75 ms on the GPU, compared with 6.40 ms for the transformer on the NPU, 3.7 times faster. With both on the NPU, Ripple used 52.6 mJ per job compared with 81.1 mJ, about 1.5 times less energy. On short jobs about the length of a text message, the two designs were about even, so the advantage grows with the size of the job.

Covalent's Ripple design finished each long-email-sized job in 1.75 milliseconds on an AI PC, compared with 6.40 milliseconds for a transformer, the standard design behind most AI models today. Each model ran on its own fastest chip: the GPU for Ripple, the NPU for the transformer. With both running on the NPU, the chip built for low-power AI work, Ripple used 52.6 millijoules per job compared with 81.1 for the transformer.

| One long-email-sized job (1,024 characters) | Transformer | Ripple | Ripple's gain |
|---|---|---|---|
| Time, each on its fastest chip | 6.40 ms (NPU) | 1.75 ms (GPU) | 3.7x faster |
| Chip energy, both on the NPU | 81.1 mJ | 52.6 mJ | about 1.5x less |

## What a job is

A job here is one long input, 1,024 characters or about the length of a long email, read by the model, followed by one answer. That is the shape of everyday work an AI PC could do on its own: sort an incoming email, flag a document, tag a support ticket. The test repeated the same job many times on each chip and recorded the time and the chip's energy use per job.

## Where the gain comes from

A transformer compares every character with every other character, so the work grows much faster than the input. Ripple's cost grows roughly in step with the input. On short jobs, about the length of a text message (112 characters), the two designs were close: Ripple was 1.4 to 1.5 times faster on the CPU, 1.2 times on the GPU and about even on the NPU, measured over repeated runs. On long jobs the gap opens up. A larger setting of Ripple was still 2.4 times faster than the transformer, at about the same energy (76.2 mJ).

## How fair was it

Both models were untrained, so this measures what each design costs to do a job, not how good its answers are; answer quality on standard benchmarks is reported separately. Both ran on the same AI PC in the same session. Energy is the chip's own reading per job. The comparison holds for this machine and these two job sizes.

### Key numbers

Time per job, transformer

6.40 ms

Time per job, Ripple

1.75 ms

Energy per job on the NPU, transformer

81.1 mJ

Energy per job on the NPU, Ripple

52.6 mJ

Short jobs (112 characters)

about even

### Words used here

AI PC

A personal computer with an NPU, a chip for low-power AI work, next to its CPU and GPU.

Transformer

The standard design behind most AI models today.

Job

One long input read by the model and one answer.

Millijoule (mJ)

A thousandth of a joule, a unit of energy.

Millisecond (ms)

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Wednesday, December 23, 2026
