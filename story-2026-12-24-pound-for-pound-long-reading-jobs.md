# Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs

> Among small AI models of the same size, Covalent's Ripple design gets more long reading jobs right, finishes them faster and uses less energy than a transformer.

Source: https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Thursday, December 24, 2026 › Real test · public benchmark

Real test · public benchmark

**Covalent**  · 8:20 PM ET, Thursday, December 24, 2026 (New York) · 4 min read

## Abstract

Since the 2017 paper "Attention Is All You Need", the transformer has been the standard design for AI that reads, and its hardest jobs are long ones: the more text a model must hold at once, its context window, the more each transformer step costs, because every character is compared with every other. Covalent tested its Ripple and Lattice designs against a transformer of comparable size on long reading jobs, holding the compute budget equal: same training reviews, same number of passes, or the same minutes. On 25,000 unseen movie reviews from the Long Range Arena benchmark, each 1,024 characters long, Ripple judged 83.6% correctly and Lattice 82.6%, compared with 63.9% for the transformer and 50% for guessing; with an equal 30 minutes of training the scores were 78.3%, 72.3% and 58.5%. On an AI PC, Ripple finished each such job 3.7 times faster and used about 1.5 times less energy on the NPU. On a server, its speed lead grew from 3.6 times at 1,024 characters to 9.4 times at 2,048. Within this weight class, the edge widens as jobs get longer.

Covalent's small AI designs beat a transformer of the same size on long reading jobs on all three counts that matter to anyone paying for computing: more right answers, sooner, on less energy. Given the same training, Ripple judged 83.6 percent of 25,000 unseen movie reviews correctly, compared with 63.9 percent for the transformer. On an AI PC it finished each job 3.7 times faster and, on the NPU, used about 1.5 times less energy.

## Why long reading jobs matter

The transformer, introduced in the 2017 paper "Attention Is All You Need", is the design behind most of today's AI. Its strength is also its cost: to read a passage it compares every character with every other, so doubling the length roughly quadruples the work. How much text a model can hold at once, its context window, has become one of the main races in AI. Long reading jobs are where that cost shows, and where Covalent's designs were built to compete.

## Accuracy at equal compute budget

Technical: binary sentiment classification on the Long Range Arena text task, IMDb reviews cut to 1,024 characters. Every model trained on the same 22,500 reviews, four passes in the same order, chose its settings on 2,500 held-out reviews and was scored once on 25,000 unseen ones; three runs each. In a second test every model got the same 30 minutes on one processor core instead.

| Long Range Arena text, 1,024 characters | Equal training data (25,000 unseen reviews, 3 runs) | Equal 30 minutes |
|---|---|---|
| Ripple | 83.6% | 78.3% |
| Lattice | 82.6% | 72.3% |
| Transformer | 63.9% | 58.5% |
| Coin flip | 50% | 50% |

In plain words: each review is about the length of a long email, and the model answers one question, did the writer like the film? A coin flip is right half the time. The transformer is right about 64 times in 100; Ripple about 84.

An everyday picture: a coin toss at the start of a cricket match looks like pure chance, but the speed of the throw, the number of spins and the forces on the coin decide it. Read those clues well and the call stops being a guess. A review hides its verdict in clues spread across the passage, and Covalent's designs read them well enough to call 84 tosses in 100.

## Faster, and more so on longer jobs

Technical: one question at a time, Ripple took 1.75 milliseconds per 1,024-character job on an AI PC's GPU, against 6.40 milliseconds for the transformer on its fastest chip, the NPU. On a server processor the lead grew with length: 3.6 times at 1,024 characters (17.4 against 62.1 milliseconds) and 9.4 times at 2,048 (32 against 302).

| Time per job, server processor | Ripple | Transformer | Ripple's lead |
|---|---|---|---|
| 512 characters | 10 ms | 21 ms | 2.1 times |
| 1,024 characters | 17.4 ms | 62.1 ms | 3.6 times |
| 2,048 characters | 32 ms | 302 ms | 9.4 times |

In plain words and an everyday picture: a timed exam such as the GRE scores right answers, but only those given within the time. Speed is not the score, yet it decides how many questions get answered. A model that is both more accurate and faster answers more questions right in any fixed time.

## On less energy

With both models on the NPU, the low-power AI chip in new PCs, Ripple used 52.6 millijoules per long job against 81.1 for the transformer, about 1.5 times less. For a device on battery, or a company running millions of such jobs, that is the difference between work that pays and work that does not.

## Pound for pound

Combat sports rank fighters pound for pound: who would be best if everyone weighed the same. These are small models, compared within one weight class, and a model a thousand times larger will still read better. Within the class, on long reading jobs, Covalent's designs lead on accuracy, speed and energy, and the lead widens as the job gets longer. On short, text-message-sized jobs the designs are about even.

Footnote: accuracy was scored on a server processor; speed and energy were measured on an AI PC with untrained copies of the same designs, which run at the same speed. The next test scores the trained models on the AI PC's NPU and GPU, so all three numbers come from the same chip. Its results will be a follow-up article.

### Key numbers

Accuracy, Ripple / transformer

83.6% / 63.9%

Accuracy, Lattice

82.6%

Speed on an AI PC

3.7x faster

Speed at 2,048 characters, server

9.4x faster

Energy on the NPU

about 1.5x less

### Words used here

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Context window

How much text a model can hold and read at once.

Equal compute budget

Every model gets the same training data or the same time.

Long Range Arena

A public set of benchmarks, from 2020, for models that read long inputs.

Pound for pound

Best within the same size class.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Thursday, December 24, 2026
