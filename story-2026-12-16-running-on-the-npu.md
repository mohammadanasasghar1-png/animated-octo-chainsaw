# Built for the chip, the models run almost entirely on the NPU, not the CPU

> A model built for the NPU should actually live on the NPU. Almost every step of Covalent's models ran there, with the same accuracy as on the computer they were trained on.

Source: https://covalentnpu.com/story-2026-12-16-running-on-the-npu.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Wednesday, December 16, 2026 › Real test · runs on the chip

Real test · runs on the chip

A model built for the NPU should actually live on the NPU. Almost every step of Covalent's models ran there, with the same accuracy as on the computer they were trained on.

**Covalent**  · 9:15 AM ET, Wednesday, December 16, 2026 (New York) · 1 min read

Covalent's Lattice and Ocean models ran almost entirely on the NPU of an AMD Ryzen AI 300 chip: 322 of 324 steps for Lattice and 525 of 527 for Ocean. Each answered a question in 2.0 and 6.2 milliseconds, with no loss of accuracy.

That is less routine than it sounds. When a model's steps do not fit the NPU, the software quietly sends them to the main processor (CPU), and the “NPU” result is really a CPU result. Covalent's first attempt today did exactly that and was thrown out; the second, through AMD's own tools, kept the work on the chip.

|  | Lattice | Ocean |
|---|---|---|
| Steps placed on the NPU | 322 of 324 | 525 of 527 |
| Time per question | 2.0 ms | 6.2 ms |
| Accuracy compared with the training computer | Same | Same |

## Speed: an honest picture

Answering one question at a time, the CPU is still a little quicker, 1.4 milliseconds, compared with 2.0 on the NPU. Answering in batches of 64, Ripple handled about 5,100 questions a second on the NPU compared with 4,880 on the CPU. The NPU's real case is that it does this at low power and leaves the CPU free for everything else; the energy per answer will be measured on battery next.

### Key numbers

Steps on the NPU (Lattice)

322 of 324

Ripple, batches of 64

about 5,100 questions/s

CPU, same machine

4,880 questions/s

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html) 1:40 PM ET · 3 min read
- [Tiny NPU-native model answers 1,000 times faster and five times more accurately than a general model](https://covalentnpu.com/story-2026-12-16-tiny-npu-model-1000x-faster.html) 9:15 AM ET · 1 min read
- [Given the same size budget, the new architectures score 82 to 91%; the standard design scores 34%](https://covalentnpu.com/story-2026-12-16-equal-size-budget.html) 3:30 PM ET · 1 min read
- [Next benchmark: a public one outsiders trust, then the energy cost of each answer](https://covalentnpu.com/story-2026-12-16-next-public-benchmark.html) 3:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Wednesday, December 16, 2026
