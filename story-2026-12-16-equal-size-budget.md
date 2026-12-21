# Given the same size budget, the new architectures score 82 to 91%; the standard design scores 34%

> Think of weights as fuel and the score as distance. With every model given roughly the same tank, Covalent's architectures went 82 to 91 percent of the way; the standard design went 34.

Source: https://covalentnpu.com/story-2026-12-16-equal-size-budget.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Wednesday, December 16, 2026 › Real test · efficiency race

Real test · efficiency race

Think of weights as fuel and the score as distance. With every model given roughly the same tank, Covalent's architectures went 82 to 91 percent of the way; the standard design went 34.

**Covalent**  · 3:30 PM ET, Wednesday, December 16, 2026 (New York) · 1 min read

When every model was held to about the same size, between 120,000 and 170,000 weights, Covalent's three architectures scored between 82 and 91 percent on the held-out benchmark and the standard transformer scored 34 percent.

Size is the main cost of an AI model: more weights mean more memory, more energy and slower answers on small chips. So the useful question is not only “how good is it?” but “how good is it for its size?”. Covalent frames this as an engine race: the same fuel, different engines, measured by how far each one gets.

#### Held-out benchmark at equal size (about 120k to 170k weights)

Waves: Ripple129k weights

91.1%

Spanner158k weights

85.9%

Lattice121k weights

85.1%

Waves: Ocean153k weights

81.6%

Transformer168k weights

34.0%

## How many weights does it take to reach a score?

Turned around, the race asks how big a model must be to clear a bar. To reach 85 percent, Lattice needed about 121,000 weights and Ripple fewer than 130,000. The transformer never reached 85 percent, even when it was given 599,000. Only Ripple cleared 90 percent at this size.

A second test pointed the same way on ordinary text. Asked to predict the next letter of Shakespeare, Lattice reached the best score of any model with 396,000 weights, edging a transformer that had 612,000. That was a single run on a small text, so it is a hint, not a result.

## The catch

Fewer weights does not mean less work. Lattice reuses the same small rule many times over, so it took longer to train than the transformer of similar size. What it saves is memory and size on the chip, which is what matters on a PC or a pair of AI glasses. Energy per answer on battery, the measure that settles the race for devices, is the next test.

### Key numbers

Best score at equal size

91.1% (Ripple)

Transformer at equal size

34.0%

Weights for Lattice to reach 85%

about 121k

Transformer reached 85%?

No, even at 599k

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html) 1:40 PM ET · 3 min read
- [Tiny NPU-native model answers 1,000 times faster and five times more accurately than a general model](https://covalentnpu.com/story-2026-12-16-tiny-npu-model-1000x-faster.html) 9:15 AM ET · 1 min read
- [Built for the chip, the models run almost entirely on the NPU, not the CPU](https://covalentnpu.com/story-2026-12-16-running-on-the-npu.html) 9:15 AM ET · 1 min read
- [Next benchmark: a public one outsiders trust, then the energy cost of each answer](https://covalentnpu.com/story-2026-12-16-next-public-benchmark.html) 3:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Wednesday, December 16, 2026
