# Waves, mazes and bent light run on the NPU with 0 wrong values, but no faster than a processor

> The equations behind four of Covalent's pictures ran on the NPU without a wrong value. A processor was faster.

Source: https://covalentnpu.com/story-2026-12-29-waves-mazes-bent-light-npu-0-wrong  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Tuesday, December 29, 2026 › Research papers · On the NPU

Research papers · On the NPU

**Covalent**  · 5:24 PM ET, Tuesday, December 29, 2026 (New York) · 2 min read

## Abstract

A chip that works in whole numbers, over hundreds of small steps, can let small errors grow, so whether an NPU computes a physics equation correctly has to be checked. Covalent presents runs of the equations behind four of its pictures on the NPU of an AI PC: one wave, 32 waves at once, 100 mazes, and light bending around a black hole. Compared with the same whole-number calculation on a processor, 0 of 1,638,400 heights were wrong in each of the two wave tests and 0 of 4,800,000 checks on 1,600,000 light rays. Compared with the exact shortest distances, 0 of 3,276,800 maze distances were wrong. The NPU was not faster than the best processor time in any test that was timed, and the first wave program was wrong at every point until a storage bug was fixed.

Pictures can be drawn on any computer. The question in this paper is whether the NPU gets the equations behind them right. Each prediction was written down before the first run, and each test was run at least twice.

| Test | Values checked | Wrong |
|---|---|---|
| One wave | 1,638,400 | 0 |
| 32 waves at once | 1,638,400 | 0 |
| 100 mazes | 3,276,800 | 0 |
| Light near a black hole, 1,600,000 rays | 4,800,000 | 0 |

Wrong means different from the same whole-number calculation on a processor, or, for mazes, from the exact shortest distance. The waves stay within 0.045% of the peak of a double precision calculation. Against the textbook formula, one drip is 5.5% off, because the sheet of points is coarse. A processor shows the same differences.

## What missed

Speed. The best processor time was shorter in every test that was timed, and for mazes the best ordinary method was about 40 times faster.

| Time for one call, ms | NPU | Processor, best |
|---|---|---|
| One wave, 400 steps | 3.35 | 1.72 |
| One maze | 14.8 | 0.37 |
| 32,768 light rays | 1.21 | 0.21 |

The first wave program was also wrong at every point, in five runs of five. The cause was a storage bug in the program, not the chip or the physics, and it was fixed the same day.

The runs say nothing about how well Covalent's language models read. In a separate test of 120 questions, Ripple, Ocean and Lattice gave the same answers on the NPU as on a processor, and Spanner gave a different answer on 10, a fault still being fixed.

## In plain words

Give the same long page of sums to two clerks and compare every line. The new clerk, the NPU, made no mistakes. The experienced one, the processor, made none either and finished first. Getting the sums right comes before getting them done quickly, and this was the test of getting them right.

The full paper, with its limits and data, is [Waves, mazes and bent light run on the NPU with no wrong values](https://covalentnpu.com/research-npu) . It is a working paper and has not been peer reviewed.

### Key numbers

Wave heights wrong, each of two tests

0 of 1,638,400

Maze distances wrong

0 of 3,276,800

Light checks wrong

0 of 4,800,000

One wave, NPU against the best processor time

3.35 ms, 1.72 ms

One maze, NPU against one processor core

14.8 ms, 0.37 ms

### Words used here

NPU

A low-power chip built for AI work.

Processor

The main chip of a computer, also called the CPU.

Peak

The wave's greatest height.

### How to read this

A summary of a Covalent working paper, not peer reviewed. All of it is a real test on the NPU of one AI PC, on December 29, 2026. The full paper has the limits and the data.

## More from this front page

- [Retested on real data, a wave rule's miss on a uranium alloy falls from 8.24 to 0.69 meV](https://covalentnpu.com/story-2026-12-29-uranium-alloy-retest-8-to-0-7-mev) 3:15 PM ET · 2 min read
- [A wave rule learned from examples ran on the NPU with none of its 655,360 values wrong](https://covalentnpu.com/story-2026-12-29-wave-rule-learned-from-examples-on-the-npu) 2:15 PM ET · 2 min read
- [Covalent's black hole rule turns a real star's orbit within 0.06% of Einstein's equation](https://covalentnpu.com/story-2026-12-29-black-hole-rule-turns-orbit-of-star-s2) 2:15 PM ET · 1 min read
- [Covalent's wave rule cuts error 61% on a uranium alloy's sideways waves but misses lengthwise ones](https://covalentnpu.com/story-2026-12-29-uranium-alloy-vibrations-grid-rule) 2:15 PM ET · 2 min read
- [A rule learned from satellite pictures finds the wind's direction 10 days of 10, but is 27% slow](https://covalentnpu.com/story-2026-12-29-satellite-pictures-wind-direction-not-speed) 2:15 PM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Tuesday, December 29, 2026
