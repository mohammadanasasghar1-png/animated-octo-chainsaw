# Today at Covalent

> Each day's most important Covalent test result, newest first, with what it is compared against.

Source: https://covalentnpu.com/headlines  
Publisher: Covalent (covalentnpu.com)

**Friday, January 1, 2027** Today's front page · times are New York time

Covalent solves grid problems on the NPU, the AI chip in new PCs. [What Covalent does →](https://covalentnpu.com/applications) [For investors →](https://covalentnpu.com/investors)

#### Lines of equal pull around a star and one planet. The planet's weight is drawn far too large, so that the eye can see it. An illustration.

Gold and blue rings around a bright center, pushed out of shape by a small second set of rings on the right

8:29 AM ETResearch papers · Planets

## [With Earth taken out, its neighbors' errors give back the weight of Earth and Moon, 0.009% off](https://covalentnpu.com/story-2027-01-01-earth-removed-and-weighed-by-its-neighbors)

Covalent removed Earth from a calculation of the solar system. From the places of Mercury, Venus and Mars alone, the calculation worked out what was missing and how heavy it was. The answer was recovered from NASA's planet table, not measured in the sky.

Every planet tugs on the others. Leave one out, and the rest end up in slightly wrong places. Those errors say how heavy the missing planet is and where it should be.

Baselines: NASA's planet table for the weight and the places; the same calculation with Earth left in, where Venus misses by at most 0.3 km.

An open-book test. The table was made with the same laws, so it already holds the answer. Nothing here is new physics.

[Read the full story · 2 min read →](https://covalentnpu.com/story-2027-01-01-earth-removed-and-weighed-by-its-neighbors)

**The weight** 0.009% off for Earth and Moon together; 1% was allowed.

**Without Earth** Venus ends up 57,743 km from its real place after ten years.

**Einstein's correction** Recovered as 0.9986, where 1 is Einstein and 0 is Newton.

9:21 PM ETReal test · NPU

### [Paired with a route planner, Covalent's Ripple finishes 76% more puzzle-game levels](https://covalentnpu.com/story-2027-01-01-ripple-finishes-76-percent-more-puzzle-game-levels)

On 25 public games that come with no instructions, Ripple and a planner finished 7.4 levels a run, up from Ripple's 4.2 two days earlier. Ripple itself adds about a fifth on top of the planner, and the result holds on the NPU.

#### Levels finished per run, of 183, 25 public puzzle games (higher is better)

Planner + Ripple (Covalent)90 runs

7.4

Planner, no model90 runs

6.3

Planner + image network30 runs

6.2

Ripple, no planner, Dec 3030 runs

4.2

On December 30 Covalent's models could tell what on a screen was worth touching, but not how to get there. Now a planner works out the way, Ripple points at what matters, and together they finish many more levels.

Most of the gain comes from the planner, which is a set of rules and not a model. The score is 0.67, where a person is 100. On the NPU one screen took 4.7 ms, slower than the processor at its best.

[Read the full story · 3 min read →](https://covalentnpu.com/story-2027-01-01-ripple-finishes-76-percent-more-puzzle-game-levels)

9:43 AM ETReal test · one AI PC

### [Trained on one AI PC, Covalent's Wire Ripple makes 34% less grid error than a transformer](https://covalentnpu.com/story-2027-01-01-wire-ripple-34-percent-less-grid-error)

After the same 20 minutes of training on the same machine, Wire Ripple left 1.86 megawatts of unexplained power per substation on a 118-bus test grid, against 2.84 for a transformer. On the NPU its lead is 22%.

#### Error per substation, 118-bus grid, nothing out of service (MW-equivalent, lower is better; trained 20 minutes each on one AI PC, 2 runs)

Wire Ripple (Covalent)follows the real power lines

1.86

Ripple (Covalent)grid laid out in one row

2.25

Transformersame 20 minutes

2.84

Straight-line modelthe starting point for all

3.33

Before a grid operator moves power, software must work out the voltage at every substation. Given the same practice time on an ordinary AI PC, Covalent's design made about a third less error than a transformer.

Equal time, not equal steps: the transformer completed 3 to 5 times fewer training steps. This is a win over a transformer, not the best score on the benchmark: a newer published model, GENCO, reports 0.27 on this grid. The NPU was slower than the processor here.

[Read the full story · 3 min read →](https://covalentnpu.com/story-2027-01-01-wire-ripple-34-percent-less-grid-error)

8:29 AM ETResearch papers · The Sun

### [Seen from two angles, the Sun keeps one size, with no sign of a black hole inside it](https://covalentnpu.com/story-2027-01-01-sun-one-size-from-two-angles)

A satellite 67 degrees to the side saw the same ultraviolet Sun as two on Earth's side, within 0.14% and 0.25%. In visible light its radius came out at 695,980 km, against 696,000 in the textbook.

A black hole can weigh as much as the Sun and still be only a few kilometers wide. So measuring size, from more than one side, is a way to tell them apart.

An open-book test, and a weak one for a small black hole. The ultraviolet size was 1.3% above the textbook, where 1% was allowed.

[Read the full story · 3 min read →](https://covalentnpu.com/story-2027-01-01-sun-one-size-from-two-angles)

8:29 AM ETResearch papers · Model race

### [With no formula given, Ripple predicts galaxy speeds with 16% less error than the known formula](https://covalentnpu.com/story-2027-01-01-galaxy-speeds-with-no-formula-given)

On 147 galaxies, each predicted without having been seen in training, Covalent's Ripple had a typical miss of 8.33%, against 9.88% for the known formula. The lead is early. The rule also runs on the NPU, with its accuracy kept.

The models were given data and no formula. On galaxies they came about as close as the formula already known.

Ripple's lead is 1.55 points, with a range from −1.28 to 4.51, so it could be luck. The models did not help on the other four questions tried.

[Read the full story · 3 min read →](https://covalentnpu.com/story-2027-01-01-galaxy-speeds-with-no-formula-given)

8:29 AM ETResearch papers · Ring galaxies

### [In 107 galaxies, Covalent finds the outer ring is typically 2.28 times as wide as the inner one](https://covalentnpu.com/story-2027-01-01-two-rings-of-107-galaxies)

Covalent compared the two rings of 107 real galaxies with six simple ideas for what makes them, with nothing fitted. The closest comes within 0.3 points of the best that any single number could do, and measured spin points to what to follow next.

Real ring galaxies do not share one ratio. So a rule that names one number can't be right for most of them, however close it comes to the middle.

An open-book test: a ratio of about 2.2 was already known. The closest rule is 12.0% off, and the 10% mark was not met; no single number could have met it.

[Read the full story · 2 min read →](https://covalentnpu.com/story-2027-01-01-two-rings-of-107-galaxies)

## Earlier front pages

Thursday, December 31, 2026

Real test · NPU and processor

### [Covalent predicts how galaxies bend light from how they spin, with a typical miss of 8.2%](https://covalentnpu.com/story-2026-12-31-galaxy-spin-predicts-bent-light)

One number was set on the spin of 147 galaxies, then used unchanged on something it had never seen: how other galaxies bend the light passing them. Counting only their gas and stars misses by 71.9%. The law is known science; the new part for Covalent is running it on the NPU, with no wrong values. [Read the story →](https://covalentnpu.com/story-2026-12-31-galaxy-spin-predicts-bent-light)  [Also that day: Fourteen Covalent tests on the NPU match the processor on all 133 million values, twice →](https://covalentnpu.com/story-2026-12-31-fourteen-tests-on-the-npu-match-the-processor)

Wednesday, December 30, 2026

Real test · NPU

### [On the NPU, Covalent's Lattice reads a puzzle-game screen 2.4x faster than on the processor](https://covalentnpu.com/story-2026-12-30-lattice-reads-puzzle-games-2-4x-faster-on-the-npu)

Covalent's models played 25 public puzzle games that come with no instructions. Lattice read each screen in 2.8 milliseconds on the NPU, against 6.6 on the same PC's processor at its best. Ripple was the better player: 4.2 levels finished on average, against 3.2 for a plain image network. All scores are far below a person's. [Read the story →](https://covalentnpu.com/story-2026-12-30-lattice-reads-puzzle-games-2-4x-faster-on-the-npu)  [Also that day: Covalent rebuilds a missing day of the Sun with 65 to 71% less error than copying the nearest day →](https://covalentnpu.com/story-2026-12-30-missing-day-of-the-sun-rebuilt)

Tuesday, December 29, 2026

Research papers · On the NPU

### [Waves, mazes and bent light run on the NPU with 0 wrong values](https://covalentnpu.com/story-2026-12-29-waves-mazes-bent-light-npu-0-wrong)

Covalent ran the equations behind four of its pictures on the NPU and checked every value. All of them matched: 3.3 million wave heights, 3.3 million maze distances and 1.6 million light rays. [Read the story →](https://covalentnpu.com/story-2026-12-29-waves-mazes-bent-light-npu-0-wrong)  [Also that day: Retested on real data, a wave rule's miss on a uranium alloy falls from 8.24 to 0.69 meV →](https://covalentnpu.com/story-2026-12-29-uranium-alloy-retest-8-to-0-7-mev)

Monday, December 28, 2026

Real test · NPU

### [On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)

On the NPU of one AI PC, Ripple read a 2,048-character text in 6.51 milliseconds; a transformer of the same width took 26.27 on the same chip. Of the three chips in the PC, the NPU was Ripple's fastest at that length. On short texts the two designs were close, with the transformer slightly ahead. [Read the story →](https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu)

Sunday, December 27, 2026

Real test · n against n²

### [Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)

A transformer compares every character with every other, so its work grows with the square of a text's length, n²; Ripple's grows with n. On one server processor core that put Ripple 3.6 times ahead at 1,024 characters and 9.4 times at 2,048. Ripple also drafted 64 characters of Wikipedia text in one 2.4-millisecond pass, with sharper first guesses than a same-size transformer: 3.27 bits of doubt against 3.80. [Read the story →](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)

Saturday, December 26, 2026

Real test · email as a graph

### [Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)

Ripple read 2,346 email threads and 1,040 people in 25 milliseconds, against 193 for a full transformer, and named more hidden topics in every run. Turned into a graph, the same mailbox put the right email in the top five for 23 of 24 questions, against 10 for ordinary mail search. [Read the story →](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)

Friday, December 25, 2026

Real test · electricity markets

### [Cheapest for Whom? Four Questions Behind Every Electricity Market](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions)

The goal, local power, trading with neighbors and battery timing decide what residents pay for electricity. Nevada shows how the four questions work. [Read the story →](https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions)  [Also that day: 25% less error than a transformer on a public power-flow benchmark →](https://covalentnpu.com/story-2026-12-25-power-flow-25-percent-less-error)

Thursday, December 24, 2026

Real test · public benchmark

### [Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs)

Given the same training, Ripple judged 83.6% of 25,000 unseen movie reviews correctly against 63.9% for a transformer, ran 3.7 times faster on an AI PC and used about 1.5 times less energy on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs)  [Also that day: grid solver clears congestion cases 17 times faster →](https://covalentnpu.com/story-2026-12-24-grid-solver-17-times-faster)

Wednesday, December 23, 2026

Real test · AI PC

### [Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy)

Each job was one long input, about the length of a long email, and one answer. Ripple finished a job in 1.75 ms; a transformer of comparable size took 6.40 ms. On the NPU, Ripple used 52.6 mJ per job against 81.1 mJ. [Read the story →](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy)

Tuesday, December 22, 2026

Real test · scheduler

### [Covalent's main library now records each scheduling decision in 0.15 ms, down from 4.0 ms](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library)

An internal audit of Covalent's own software found where the scheduler wasted time. The fixes are now in the main version of the library, with new tests that run eight threads at once. [Read the story →](https://covalentnpu.com/story-2026-12-22-scheduler-fixes-join-main-library)

Monday, December 21, 2026

Real test · public benchmark

### [Given the same 30 minutes, Covalent's Ripple model scores 78.3% on a standard long-text benchmark](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes)

On the text task of Long Range Arena, a standard test of reading long inputs, Ripple scored 78.3% and Lattice 72.3%. A transformer given the same 30 minutes on the same processor scored 58.5%. [Read the story →](https://covalentnpu.com/story-2026-12-21-ripple-long-text-benchmark-30-minutes)

Sunday, December 20, 2026

Real test · NPU

### [Covalent's chip scheduler now keeps its records in about 1 ms per job, down from 31 ms](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms)

Writing down each decision used to take longer than the job itself. After a fix found in a live run, record-keeping adds about one millisecond to each job on the NPU. [Read the story →](https://covalentnpu.com/story-2026-12-20-scheduler-record-keeping-1-ms)

Thursday, December 17, 2026

Real test · public benchmark

### [Fixing only the one wrong part of an answer lifts accuracy to 73.8% on a public benchmark](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark)

Most wrong answers had just one wrong piece. Covalent now scores each piece of an answer separately and replaces only the weak one, instead of throwing the whole answer away. [Read the story →](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark)

Wednesday, December 16, 2026

Real test · AI models

### [Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures)

Covalent wrote its own small AI models from scratch, shaped like the NPU chip itself, and ran them on the same benchmark as a standard model of the same size. All three new architectures passed comfortably; the standard design scored well below them. [Read the story →](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures)

Tuesday, December 15, 2026

Real test · power grids

### 23,856 hours of real French electricity demand solved on the NPU, every answer exact

The grid sweep finished with zero disagreements against HiGHS: 2.7x / 4.9x / 17x faster than HiGHS solving each hour from scratch, on three grid sizes. [Grids →](https://covalentnpu.com/grids)

Monday, December 14, 2026

Real test · batteries

### 10,000 battery charge plans at once on the NPU, at 2.5x less energy than the best batched CPU

2.85 microjoules per schedule, compared with 7.05 on the best batched CPU, at 0.7x its speed. Same day: grid energy rerun, 6.0x / 8.8x / 23.9x less than HiGHS from scratch. [Battery →](https://covalentnpu.com/battery)

Monday, December 7, 2026

Real test · power grids

### Real French demand on the NPU: up to 18.4x faster and 19.7x less energy

4.0x / 6.9x / 18.4x faster than HiGHS solving each hour from scratch on its best 8 cores; every hour certified exact. [Results →](https://covalentnpu.com/results)

All results are real tests measured in-house on the NPU of an AI PC, December 2026. Method detail is held back until the patent is filed.
