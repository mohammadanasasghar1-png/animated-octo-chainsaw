# Paired with a route planner, Covalent's Ripple finishes 76% more puzzle-game levels

> Two days ago Ripple could see what to touch in an unfamiliar game, but had no plan. With a route planner beside it, it now finishes 7.4 levels a run instead of 4.2, on the server and on the NPU alike.

Source: https://covalentnpu.com/story-2027-01-01-ripple-finishes-76-percent-more-puzzle-game-levels  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Friday, January 1, 2027 › Real test · NPU

Real test · NPU

**Covalent**  · 9:21 PM ET, Friday, January 1, 2027 (New York) · 3 min read

## Abstract

ARC-AGI-3 is a public benchmark of puzzle games that arrive without instructions, so a player must find out what each thing on the screen does and then work out how to reach it. In a first test on December 30, Covalent's Ripple learned the first part and finished 4.2 of 183 levels a run, but it chose one move at a time and could not plan. Covalent presents a player that pairs Ripple with a route planner: the planner, a set of rules, works out the way, and Ripple rates what is worth touching. Over 90 runs on the 25 public games the pair finished 7.4 levels a run, 76% more than Ripple alone, and doubled the score from 0.32 to 0.67, where a person is 100. In a confirming test on 60 fresh runs each, set beforehand, Ripple added 1.27 levels to the planner's own 6.15, about 21% more. On the NPU of one AI PC the pair finished 8.0 levels a run, against 7.7 on the same PC's processor. Most of the gain comes from the planner, and the scores remain far below a person's.

**Earlier in the Model architecture design series**
- [Dec 30: On the NPU, Covalent's Lattice reads a puzzle-game screen 2.4x faster than on the processor](https://covalentnpu.com/story-2026-12-30-lattice-reads-puzzle-games-2-4x-faster-on-the-npu)
- [Dec 28: On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)

**Paired with a route planner, Covalent's Ripple finished 7.4 puzzle-game levels a run, 76% more than the 4.2 it finished alone on December 30.**  The score doubled, from 0.32 to 0.67 on a scale where a person is 100.

The games come from [ARC-AGI-3](https://arcprize.org/arc-agi/3) , a public benchmark by the ARC Prize Foundation. Nothing explains the rules, and a level counts only if it is finished within five times the moves a person needs. The 25 public games hold 183 levels.

## Who does what

The December 30 story ended on a gap: the models could tell which move would change something, but had no idea how to get anywhere. The planner fills that gap. It is a set of rules, not a model. It watches how things move and then looks for a whole route. Ripple, as trained for December 30, rates what is worth touching.

| Player, server processor | Levels a run, of 183 | Score, a person is 100 | Runs |
|---|---|---|---|
| Planner + Ripple (Covalent) | 7.4 | 0.67 | 90 |
| Planner, no model | 6.3 | 0.50 | 90 |
| Planner + plain image network | 6.2 | 0.50 | 30 |
| Ripple alone, Dec 30 | 4.2 | 0.32 | 30 |
| Color-and-size rule, Dec 30 | 3.7 | 0.24 | 10 |

## Ripple earns its place

The planner alone accounts for most of the climb, so the question is what Ripple adds. **On 60 fresh runs each, in a test set beforehand, the planner finished 6.15 levels without Ripple and 7.42 with it, about 21% more.**  The gap of 1.27 levels is four times its standard error of 0.30, so luck is an unlikely cause. The plain image network, given the same seat, added nothing.

## The same on the NPU

| One AI PC, 10 runs each | NPU | Processor |
|---|---|---|
| Levels a run, of 183 | 8.0 | 7.7 |
| Score, a person is 100 | 0.85 | 0.82 |
| Time to read one screen | 4.7 ms | 2.8 to 2.9 ms at its best |

The two chips chose the same top move on 98.04% of 24,851 screens, just past the 98% mark set beforehand. On December 30 that figure was 97%. The difference of 0.3 levels is within luck, so the finding is that play carries over to the NPU, not that the NPU plays better. The processor is still the faster chip for Ripple on this job.

## What is still missing

The score is under 1, where a person is 100. The models also tried to guess the next screen and the goal of each game, and neither guess helped the player. With 4,000 moves allowed in every game, the planner alone finished 23.3 levels and the pair 21.7, over three runs each, too few to rank. And the planner was corrected once after its first scores on these games, which rose from 5.3 to 6.3 levels; the correction was worked out on practice games only.

## In plain words

Put someone in a strange building and ask them to switch on the lights. One person knows a switch when they see it. Another is good at finding the way through corridors. Each alone gets a few rooms lit. Together they light more.

## An everyday picture

Think of a timed test such as the GMAT. Before, the candidate spotted the useful facts in a question but answered by instinct. Now the candidate also writes out the steps. The mark goes up by three quarters, and the top score is still a long way off.

These are the benchmark's 25 public games, scored with its own code. The ARC Prize leaderboard uses hidden games, so these scores cannot be placed on it. Energy was not measured.

### Key numbers

Levels a run, planner + Ripple

7.4 of 183

Ripple alone, Dec 30

4.2 of 183

Planner, no model

6.3 of 183

Ripple's share, 60 fresh runs each

+1.27 levels, 21% more

On the NPU

8.0, against 7.7 on the processor

Score where a person is 100

0.67

Where it ran

Averages: a server processor. Chip test: one AI PC

### Words used here

Route planner

Rules that search for a whole path before the first step is taken.

NPU

A chip built for AI, found in AI PCs beside the processor and the graphics chip.

Standard error

How far an average could drift by luck alone.

Benchmark

A public test that anyone can run, so results can be compared.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [With Earth taken out, its neighbors' errors give back the weight of Earth and Moon, 0.009% off](https://covalentnpu.com/story-2027-01-01-earth-removed-and-weighed-by-its-neighbors) 8:29 AM ET · 2 min read
- [Trained on one AI PC, Covalent's Wire Ripple makes 34% less grid error than a transformer](https://covalentnpu.com/story-2027-01-01-wire-ripple-34-percent-less-grid-error) 9:43 AM ET · 3 min read
- [Seen from two angles, the Sun keeps one size, with no sign of a black hole inside it](https://covalentnpu.com/story-2027-01-01-sun-one-size-from-two-angles) 8:29 AM ET · 3 min read
- [With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula](https://covalentnpu.com/story-2027-01-01-galaxy-speeds-with-no-formula-given) 8:29 AM ET · 3 min read
- [In 107 galaxies, Covalent finds the outer ring is typically 2.28 times as wide as the inner one](https://covalentnpu.com/story-2027-01-01-two-rings-of-107-galaxies) 8:29 AM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Friday, January 1, 2027
