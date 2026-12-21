# Tiny NPU-native model answers 1,000 times faster and five times more accurately than a general model

> On the same NPU and the same questions, Covalent's 121,000-weight Lattice model answered in 2 milliseconds and got 86% right. Qwen3 1.7B, a popular free model 14,000 times its size, took about 2 seconds and got 16% right.

Source: https://covalentnpu.com/story-2026-12-16-tiny-npu-model-1000x-faster.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Wednesday, December 16, 2026 › Real test · on the NPU

Real test · on the NPU

On the same NPU and the same questions, Covalent's 121,000-weight Lattice model answered in 2 milliseconds and got 86% right. Qwen3 1.7B, a popular free model 14,000 times its size, took about 2 seconds and got 16% right.

**Covalent**  · 9:15 AM ET, Wednesday, December 16, 2026 (New York) · 1 min read

Covalent's smallest model answered database questions about 1,000 times faster than Qwen3 1.7B on the same AI chip, and got five times as many right, in a head-to-head test run today.

The comparison is a specialist against a generalist. Qwen3 1.7B, released by Alibaba, is one of the most widely used free AI models and is small enough to run on a PC's NPU. It knows a great deal about almost everything. Covalent's Lattice model knows one job and nothing else, and has 121,000 weights against Qwen's 1.7 billion.

|  | Lattice (Covalent) | Qwen3 1.7B |
|---|---|---|
| Right answers, held-out questions | 85.8% | 16.2% |
| Right answers, 40 hand-written questions | 36 of 40 | 8 of 40 |
| Time per question on the NPU | 2.0 ms | 2,073 ms |
| Weights | 121 thousand | 1.7 billion |

## Why the gap is so wide

A general model has to reason its way to the answer and write it out word by word, which takes time and leaves room for small mistakes such as a misspelled category or a wrong sort order. Lattice reads the question once and fills in the answer's slots directly, and a checking step confirms that every firm and place it names really exists in the directory.

For a business the lesson is not that general models are bad. It is that a job done thousands of times a day can be handed to a tiny specialist that answers instantly, costs almost nothing to run and leaves the chip free for other work.

## Was it a fair fight?

Qwen was not trained on this job, so Covalent gave it every advantage a prompt can give: four worked examples, the full list of allowed categories and the exact answer format. Its answers were scored with the same rules as Lattice's. Lattice, by contrast, was trained for this job, so the fair reading is “a specialist beats a much larger generalist”, not “the small model is smarter”.

Both ran on the same AMD Ryzen AI 300 NPU. Qwen ran through FastFlowLM, a popular tool for running language models on these chips.

### Key numbers

Faster per question than Qwen3 1.7B

about 1,000x

More right answers than Qwen3 1.7B

about 5x

Smaller than Qwen3 1.7B

about 14,000x

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html) 1:40 PM ET · 3 min read
- [Given the same size budget, the new architectures score 82 to 91%; the standard design scores 34%](https://covalentnpu.com/story-2026-12-16-equal-size-budget.html) 3:30 PM ET · 1 min read
- [Built for the chip, the models run almost entirely on the NPU, not the CPU](https://covalentnpu.com/story-2026-12-16-running-on-the-npu.html) 9:15 AM ET · 1 min read
- [Next benchmark: a public one outsiders trust, then the energy cost of each answer](https://covalentnpu.com/story-2026-12-16-next-public-benchmark.html) 3:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Wednesday, December 16, 2026
