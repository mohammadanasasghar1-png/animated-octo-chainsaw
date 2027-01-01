# With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula

> Working paper: six Covalent models learn their own rules for five open questions. On 147 unseen galaxies, Ripple is 8.33% off, against 9.88% for the known formula. An early lead, not yet certain.

Source: https://covalentnpu.com/research-model-race  
Publisher: Covalent (covalentnpu.com)

Bands of blue and gold rising from the left and drawing together on the right Computed live in your browser. Tap to start a ripple.

**The rotation of 147 galaxies, laid over one another** The measured speeds of 147 real galaxies, laid over one another. Left is the middle of each galaxy, right is its outer edge, and up is faster. Every galaxy is scaled to its own edge. The color makes one full turn for every 21 curves it passes, so crowded bands mean that many galaxies agree.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

January 1, 2027. Working paper, not peer reviewed.

## Abstract

When a calculation and a measurement disagree and no ordinary cause explains it, we write the gap down. Here six of our models each tried to learn a better rule from the data for five such questions. None was matched to a question beforehand. On galaxies, with no formula given, Ripple had a typical miss of 8.33% over 147 galaxies, each one unseen, against 9.88% for the known formula with one constant. That is 16% less error. Lattice had 11% less, and Ocean 7% less. It is an early lead. Ripple was picked out after all the scores were known, the range of the gain includes zero, so luck is not ruled out, and with a single training the gain is 9%. In the first race, on 74 hidden galaxies, the model chosen beforehand was Lattice. It was 9.93% off, against 11.40%. On metals the chosen models were 4.3% off, where our December rule was 9.3% off, and a simple fit by hand did better, at 3.2%. On the other three questions they found nothing useful, and all five questions stay open. Ripple's galaxy rule then ran on the NPU and kept its accuracy, but it was 4 to 5.5 times slower there than on one processor core.

## 1. Introduction

Our [spooky list](https://covalentnpu.com/spooky-list)  holds gaps between a rule and a measurement that ordinary causes do not explain, and gaps still waiting for a test. A natural question is whether a model that learns its rule from data can find what a formula misses.

Different models may suit different questions. So we did not decide beforehand which model belongs where. Every model got the same data and the same training menu, and the data chose.

## 2. Data and method

**Models.**  Lattice, Ripple, Ocean and three newer designs that we have not described yet. A plain small network, not ours, ran beside them, together with today's best formula and a plain guess.

**Galaxies.**  The measured speed at the outer edge of 147 galaxies [1]. The models saw the pull of each galaxy's gas and stars and a few facts about the galaxy. They were given no formula and no constant.

**Metals.**  The fastest vibration of nickel, palladium and thorium, lengthwise and sideways, six numbers in all [2] [3]. The models learned on made-up crystals only.

**Three smaller questions.**  The speed of a crowd of falling balls, the changing wait times of a graphics chip, and the rare scores that change when a question is run again on the NPU.

**Choosing.**  A model is chosen on training data alone, and then scored once on hidden data. For galaxies we also show every model's hidden score, but choosing by those scores would be choosing by the answers.

**Marks.**  All marks were written before training. The galaxy and metal data are public and were known to us, so this is an open-book test. Training ran on a processor in the cloud.

Six sets of blue and gold rings spreading over the same surface until they meet

Finding

With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula.

A typical miss of 8.33% against 9.88%, over 147 galaxies, each one unseen. An early lead: Ripple was picked out after the scores were known, its range still includes zero, and a single training gives 9%. The model chosen beforehand was Lattice.

**The spreading of six wavefronts over one uneven floor.**  Six drips start at six places on the same uneven floor. Each ring spreads until it meets a neighbor. Six models trying the same problem are a little like that. An illustration, not a result.

## 3. Results

### 3.1 Galaxies

In the first race the models learned on 73 galaxies and were scored on 74 others. Lattice was chosen. It missed by 9.93%, inside the 10% mark, against 11.40% for the one constant. The gain is 1.47 points, with a 95% range from −2.31 to 7.29. That range includes zero, so the second mark, a certain gain, was missed.

Then every one of the 147 galaxies was predicted only by models that had not seen it (Figure 1, Table 1). Ripple came out lowest at 8.33%, against 9.88% for the one constant. Here too no model's gain is certain: for Ripple it is 1.55 points, with a range from −1.28 to 4.51. That is a 99.2% range, wider than usual because six models had a try.

**Figure 1.**  Typical miss in the speed at a galaxy's edge, in percent. Lower is better.

### 147 galaxies, each one unseen

Percent, the middle galaxy. Average of four ways to split the data. Against the known formula, Ripple has 16% less error, Lattice 11% less and Ocean 7% less. The control shows that the models did learn something about galaxies.

**Table 1.**  All models on the 147 galaxies. Nine galaxies did not fit the one constant at first. The last column counts how many of them each model brings within 10%.

| Model | Typical miss | Error against the formula | One split at a time | Misfits within 10% |
|---|---|---|---|---|
| Ripple | 8.33% | 16% less | 9.0% | 1 of 9 |
| Lattice | 8.84% | 11% less | 9.0% | 1 of 9 |
| Ocean | 9.19% | 7% less | 10.7% | 3 of 9 |
| Plain network | 9.83% | 1% less | 10.9% | 3 of 9 |
| One constant, the formula | 9.88% |  | 9.9% | 1 of 9 |
| Newer design A | 10.36% | 5% more | 10.4% | 1 of 9 |
| Newer design B | 10.83% | 10% more | 11.7% | 3 of 9 |
| Newer design C | 11.97% | 21% more | 12.9% | 1 of 9 |

No model fixed the galaxies that do not fit. The mark was five of nine, and the best reached three.

### 3.2 Metals

The models chosen for the three metals were 4.3% off on average, and four of six numbers came within 5%, where five were needed. Our December rule, set from the speed of sound, was 9.3% off. But one layer of springs, fitted by hand to the same points, was 3.2% off with five of six. Looking back, one model, Lattice, was 2.6% off on all six, better than the hand fit. Nothing in the training data had pointed to it, so it does not count. What helps most here is the better starting data, not the learning.

### 3.3 The other three

For the falling balls, the chosen models missed by 5.5 points, where a plain guess misses by 4.2 and a simple rule of ours with one fitted number by 3.0. For the graphics chip, the chosen model missed the next wait by 281 ms, where always guessing the middle value misses by 247 ms. For the changing scores, the chosen model caught 21% of the changes in the fifth of the runs it called riskiest. Chance alone gives 20%.

### 3.4 The galaxy rule on the NPU

Ripple's rule for all 147 galaxies then ran on the NPU of an AI PC (Table 2). This is a separate run from the one in Table 1, so its numbers differ a little. All 606 steps ran on the NPU, and 0 of 5,880 repeated calls gave a different answer.

**Table 2.**  Ripple's galaxy rule on two chips of the same PC.

|  | NPU | One processor core |
|---|---|---|
| Typical miss, 147 unseen galaxies | 8.12% | 8.52% |
| Time per galaxy, in ms | 3.85 to 5.22 | 0.93 to 0.95 |

The speeds from the two chips are 0.31% apart in the middle. The lower miss on the NPU comes from rounding. It is not a better rule.

## 4. Discussion

### 4.1 What was different

We fitted one constant to Ripple's and Lattice's own answers. It came out at 1.05e-10 meters per second squared, 2% above the one fitted to the same galaxies directly. So they came close to the known rule without being told that it exists. We saw this afterwards, and it was not one of the marks. In the first race, the constant in Lattice's answers was 13% low, and that mark was missed.

Averaging four splits helps a model and not the formula. For a single trained model, the fair numbers are 9.0% for Ripple and Lattice, against 9.9%, which is 9% less error.

In the first race one of the newer designs seemed to fix five of the nine misfits. In the second check it fixed three. A single good score on a small set is easy to mistake for a finding.

### 4.2 Limits

74 or even 147 galaxies cannot settle a gain of one or two points. Nine tank runs, 80 timed calls and a few dozen changed scores are too few to learn much from. A learned rule can also lower a miss without saying why the gap is there. The galaxy gap itself has been known to astronomers for decades and is not our discovery.

## 5. Conclusion

With no formula given, learned rules came as close to the galaxies as the known formula, and Ripple came closer, with 16% less error. More galaxies are needed to tell whether that lead holds. All five questions stay open, and nothing joins or leaves the spooky list.

## Appendix: questions

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- F. Lelli, S. S. McGaugh and J. M. Schombert. [SPARC: Mass Models for 175 Disk Galaxies with Spitzer Photometry and Accurate Rotation Curves](https://arxiv.org/abs/1606.09251)  (2016). [Data](https://zenodo.org/records/16284118) .
- Q. Bian, S. K. Bose and R. C. Shukla. [Phonon Spectra and Thermal Properties of Some fcc Metals Using the Embedded-Atom Method](https://arxiv.org/abs/cond-mat/0609352) . Journal of Physics and Chemistry of Solids (2008). Nickel and palladium measurements were read from its figures.
- A. González-Manzano, R. Heid and O. De la Peña-Seaman. [Th under pressure: effects of electronic correlation on superconductivity](https://arxiv.org/abs/2612.44899)  (2026). Thorium measurements were read from its figure.

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
