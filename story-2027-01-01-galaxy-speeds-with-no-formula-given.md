# With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula

> Models that were never told a formula exists worked out how fast galaxies turn, from data alone. It was one of five open questions they were given.

Source: https://covalentnpu.com/story-2027-01-01-galaxy-speeds-with-no-formula-given  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Friday, January 1, 2027 › Research papers · Model race

Research papers · Model race

**Covalent**  · 8:29 AM ET, Friday, January 1, 2027 (New York) · 3 min read

## Abstract

Some gaps between a calculation and a measurement have no agreed cause, or still wait for a test of the ordinary ones, and a model that learns from data might find what a formula misses. Covalent presents a race of six of its models, among them Lattice, Ripple and Ocean, on five such gaps, with the model for each chosen on training data alone and then scored on hidden data. On galaxies the chosen model, Lattice, missed the outer speed by 9.93% on 74 unseen galaxies, compared with 11.40% for the known formula with one constant; the gain of 1.47 points has a 95% range from −2.31 to 7.29. In a second check on all 147 galaxies, Ripple came out lowest at 8.33%, compared with 9.88% for the formula, and that lead could also be luck. On metals the chosen models were 4.3% off, and a simple fit by hand was 3.2% off. On the other three questions the models found nothing useful, and no question is closed yet. Ripple's galaxy rule then ran on the NPU and kept its accuracy, but was 4 to 5.5 times slower there than on one processor core.

**With no formula given, Ripple's typical miss on 147 unseen galaxies was 8.33%, against 9.88% for the known formula with one constant. That is about 16% less.**  Lattice, at 8.84%, had 11% less error, and Ocean, at 9.19%, 7% less. The lead is early: Ripple's gain is 1.55 points, and its range, from −1.28 to 4.51, includes zero, so it could be luck.

The first race was stricter. One model per question was chosen on training data alone, and then scored once. The other four questions stay open, and so does this one. The marks were written before training, and the data chose the model.

| Question | Chosen model | Simple rival | Result |
|---|---|---|---|
| Outer speed of 74 unseen galaxies, typical miss | 9.93% | 11.40%, formula with one constant | Ahead, could be luck |
| Fastest vibration of three metals, average miss | 4.3% | 3.2%, fit by hand | Behind |
| Speed of a crowd of falling balls, miss | 5.5 points | 3.0 points, a simple rule with one fitted number; 4.2, plain guess | Behind |
| Next delay of a graphics chip, miss | 281 ms | 247 ms, always the middle value | Behind |
| Rare changed scores on the NPU, caught in the riskiest fifth | 21% | 20%, chance | No better |

## A second look

Ripple's 8.33% comes from a second check, in which each of 147 galaxies was predicted only by models that had not seen it. Ripple was picked out after the scores were known. Three newer designs scored worse than the formula. Averaging over several ways to split the data helps a model and not the formula. For one split at a time the figures are 9.0% and 9.9%. The range from −1.28 to 4.51 points is a 99.2% range, wider than usual because six models had a try.

On metals, Lattice alone was 2.6% off, better than the fit by hand. Nothing in the training data had pointed to it, so it does not count. Nine galaxies fit the formula badly. No model brought more than three of them within 10%. The mark was five.

## On the NPU

Ripple's galaxy rule ran on the NPU of an AI PC. The typical miss was 8.12%, against 8.52% on one processor core. The difference is rounding, not a better rule. The NPU took 3.85 to 5.22 ms per galaxy and the processor core 0.93 to 0.95, so the NPU was slower.

## In plain words

The models were never told that a formula for galaxies exists, and came close to it from the data alone. The best of them landed a little nearer to the real speeds. There are too few galaxies here to tell whether that lead will last.

## An everyday picture

When a class takes an exam, nobody says that the top scorer passed and everyone else failed. Each score says how far someone has come. Here a student who was never shown the formula scored a little above the one who knew it by heart. One exam does not settle who is better. More exams, or more galaxies, will.

The limits and the data are in the [full paper on the model race](https://covalentnpu.com/research-model-race) . It is a working paper and has not been peer reviewed.

### Key numbers

Ripple, 147 unseen galaxies

8.33% typical miss

Known formula, same galaxies

9.88%

Range of Ripple's gain

−1.28 to 4.51 points

Chosen beforehand, 74 galaxies

9.93%, against 11.40%

Questions closed

0 of 5

Metals

4.3% off, against 3.2% by hand

Where it ran

Training in the cloud; one rule also on an NPU

### Words used here

Hidden data

Data kept away from a model until it is scored.

95% range

Where the true value would most likely lie. A 99.2% range is wider, to be more careful. If a range includes zero, there may be no gain.

Typical miss

The middle value: half of the misses are smaller, half are larger.

### How to read this

A summary of a Covalent working paper, not peer reviewed. The full paper has the limits and the data. About the picture at the top: six drips spreading over one uneven floor until the rings meet. An illustration, not a result.

## More from this front page

- [With Earth taken out, its neighbors' errors give back the weight of Earth and Moon, 0.009% off](https://covalentnpu.com/story-2027-01-01-earth-removed-and-weighed-by-its-neighbors) 8:29 AM ET · 2 min read
- [Seen from two angles, the Sun keeps one size, with no sign of a black hole inside it](https://covalentnpu.com/story-2027-01-01-sun-one-size-from-two-angles) 8:29 AM ET · 3 min read
- [In 107 galaxies, Covalent finds the outer ring is typically 2.28 times as wide as the inner one](https://covalentnpu.com/story-2027-01-01-two-rings-of-107-galaxies) 8:29 AM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Friday, January 1, 2027
