# On the NPU, Covalent's Lattice reads a puzzle-game screen 2.4x faster than on the processor

> Twenty-five games, no instructions, and a score where a person is 100. Covalent's models scored under 1. The test still showed something useful: which model suits which chip, and which one plays best.

Source: https://covalentnpu.com/story-2026-12-30-lattice-reads-puzzle-games-2-4x-faster-on-the-npu  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Wednesday, December 30, 2026 › Real test · NPU

Real test · NPU

**Covalent**  · 6:36 AM ET, Wednesday, December 30, 2026 (New York) · 3 min read

## Abstract

ARC-AGI-3 is a public benchmark of puzzle games that arrive without instructions, so a player must work out the rules by trying things. It is hard for AI because practice on other tasks says little about a game nobody has explained. Covalent presents a first test of its small models on the 25 public games, which hold 183 levels. The same simple player was used throughout, and only the model that rates the next move was swapped; none of the 25 games was used in training before play. Over three trainings, Ripple finished 4.2 levels on average, against 3.2 for a plain image network and 1.7 for the same player with no model. A small transformer, trained once, finished 3.5. On the NPU of one AI PC, Ripple played as it did on the processor, 4.8 levels against 4.9 for one training. Lattice read a screen in 2.8 milliseconds on the NPU, against 6.6 on the processor at its fastest setting, 2.4 times faster; Ripple was 1.6 times slower on the NPU. All scores were under 1, where a person is 100, and no model clearly beat a rule that looks only at color and size, which finished 3.7 levels.

**Earlier in the Model architecture design series**
- [Dec 28: On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)
- [Dec 27: Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)

Covalent's Lattice read a puzzle-game screen in 2.8 milliseconds on the NPU of an AI PC. The processor in the same PC, at its fastest setting, took 6.6. That is 2.4 times faster. Ripple went the other way: the processor read a screen in 2.9 milliseconds and the NPU in 4.6. Two models, one job, and a different best chip for each.

## The speed test

| Time to read one screen, middle of 200 | NPU | Processor at its best | Faster chip |
|---|---|---|---|
| Lattice | 2.7 to 2.8 ms | 6.6 to 7.0 ms | NPU, 2.4 times |
| Ripple | 4.5 to 4.6 ms | 2.8 to 2.9 ms | Processor, 1.6 times |

Each pair was timed twice in one session. The processor was tried with 1, 2, 4, 8 and all of its threads, and its best setting is the one shown. With a single thread it needed 16.5 milliseconds for Lattice, so a comparison against one thread alone would have made the NPU look six times faster. The fair figure is 2.4. Times cover the model, not the whole player.

## The games

The games come from [ARC-AGI-3](https://arcprize.org/arc-agi/3) , a public benchmark by the ARC Prize Foundation. Each one starts without a word of explanation. A player clicks, moves and watches what changes. A level counts only if it is finished within five times the moves a person needs.

| Player | Levels finished, of 183 | Score, a person is 100 | Trainings |
|---|---|---|---|
| Ripple (Covalent) | 4.2 | 0.32 | 3 |
| Color-and-size rule, no model | 3.7 | 0.24 | none |
| Small transformer | 3.5 | 0.21 | 1 |
| Plain image network | 3.2 | 0.21 | 3 |
| Lattice (Covalent) | 2.2 | 0.17 | 1 |
| Same player, no model | 1.7 | 0.15 | none |
| Random moves | 1.0 | 0.07 | none |

Each line is an average of ten runs per training, on a server processor. All the models had the same training time. Every one of Ripple's three trainings, at 4.9, 4.2 and 3.6 levels, finished more than the image network's average of 3.2. The transformer was trained once, so its gap to Ripple is less certain. Three other Covalent models were also tested; none finished more levels than Ripple.

## Does the NPU play the same game?

Nearly. One trained Ripple finished 4.8 levels on the NPU and 4.9 on the processor. Lattice finished 2.3 and 2.2. Looking at single moves, the two chips agreed on the best one for 97% of screens with Ripple and 96% with Lattice. The mark set beforehand was 98%, so that part missed.

## What missed

The scores are low. A person sets the 100, and Ripple's average is 0.32.

The simple rule held its ground. A rule that knows nothing but color and size finished 3.7 levels, too close to Ripple's 4.2 to call a win. With 4,000 moves allowed in every game it moved ahead: 21 levels, against 20 for Lattice and 18 to 19 for Ripple. When there is time to try almost everything, trying more matters more than choosing well.

The likely reason is that the models rate which move will change something on the screen. They have no idea what the goal is.

## In plain words

Give someone a video game with no manual. First they poke at things to see what moves. Then they form a theory about how to win. Covalent's models can now do some of the first part. The second part is what separates them from a person.

## An everyday picture

Think of a timed test such as the GMAT, in a language nobody in the room speaks. One candidate reads more than twice as fast at one desk as at another. Another gets slightly more answers right. A third simply fills in the brightest-looking box and does nearly as well as the second. Finding the right desk and answering well are separate things, and this test measured both.

These are the benchmark's 25 public games, scored with its own code. The ARC Prize leaderboard uses hidden games, so these scores cannot be placed on it.

### Key numbers

Lattice, one screen on the NPU

2.8 ms

Lattice, one screen on the processor

6.6 ms

Ripple, levels finished

4.2 of 183

Image network, levels finished

3.2 of 183

Color-and-size rule

3.7 of 183

Score where a person is 100

0.32 (Ripple)

Where it ran

Speed: one AI PC. Level averages: a server processor

### Words used here

NPU

A chip built for AI, found in AI PCs beside the processor and the graphics chip.

Processor thread

One of the lines of work a processor runs at the same time.

Benchmark

A public test that anyone can run, so results can be compared.

Image network

A standard design for reading pictures.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Covalent rebuilds a missing day of the Sun with 65 to 71% less error than copying the nearest day](https://covalentnpu.com/story-2026-12-30-missing-day-of-the-sun-rebuilt) 4:13 AM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Wednesday, December 30, 2026
