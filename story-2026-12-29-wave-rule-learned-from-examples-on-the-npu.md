# A wave rule learned from examples ran on the NPU with none of its 655,360 values wrong

> A wave rule learned from 12 simulated waters passed its test on 20 new waters and ran on the NPU without an error. It was not faster.

Source: https://covalentnpu.com/story-2026-12-29-wave-rule-learned-from-examples-on-the-npu  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Tuesday, December 29, 2026 › Research papers · Learned rule

Research papers · Learned rule

**Covalent**  · 2:15 PM ET, Tuesday, December 29, 2026 (New York) · 2 min read

## Abstract

Simulating a wave normally requires someone to supply the settings, such as how fast water moves at each depth, and for many real problems nobody knows them. Covalent presents a test of whether those settings can be learned from examples and then run on an NPU without losing accuracy. The rule learned from 12 simulated waters and was frozen before testing. On 20 new waters its largest gap after 400 steps was 0.0061% of the wave's peak, compared with 0.0074% for a rule set by hand from the true laws and 118% for one average wave speed everywhere. In each of five NPU runs, 0 of 655,360 values were wrong. The NPU was not faster than the processor, and the data were simulated.

A wave slows down where the water is shallow. Until now, Covalent's wave tests needed a person to type in by how much. In a new working paper, the software learned it from examples.

| 20 new waters, after 400 steps | Largest gap, % of the wave's peak |
|---|---|
| Learned rule | 0.0061% |
| Set by hand from the true laws | 0.0074% |
| One average wave speed everywhere | 118% |
| Most the test allowed | 1% |

The pass mark was written down before training, and the 20 test waters played no part in the learning. The third row shows why the learning mattered: with a single average speed, the error was larger than the wave itself.

## What missed

Speed. The NPU took 3.04 to 3.43 ms for 400 steps. Four processor threads took 4.00 ms in the same session, but 1.72 ms on a similar wave earlier that day. The NPU sits between the two, so this is not a speed win.

The test was also an easy one in two ways. The form of the wave equation was given, and simulated water has no noise. The rule recovered a law that was already known; it did not discover one.

## In plain words

Picture a cook who tastes 12 soups and works out the recipe, then makes 20 new ones that match. On a wave one meter high, the largest error would be about 0.06 mm, roughly the width of a hair. Handing the recipe to a second cook, the NPU, changed nothing.

The full paper, with its limits and data, is [A wave rule learned from examples runs on the NPU with no wrong values](https://covalentnpu.com/research-learned-rule) . It is a working paper and has not been peer reviewed.

### Key numbers

Largest gap, learned rule

0.0061%

Largest gap, set by hand

0.0074%

Most the test allowed

1%

Wrong values on the NPU, each of five runs

0 of 655,360

NPU time, 400 steps

3.04 to 3.43 ms

Processor time, same day

1.72 to 4.00 ms

### Words used here

NPU

A low-power chip built for AI work.

Peak

The wave's greatest height.

Pass mark

The score a test must reach, written down before it is run.

### How to read this

A summary of a Covalent working paper, not peer reviewed. The scores are real tests; the picture is an illustration. The full paper has the limits and the data.

## More from this front page

- [Waves, mazes and bent light run on the NPU with 0 wrong values, but no faster than a processor](https://covalentnpu.com/story-2026-12-29-waves-mazes-bent-light-npu-0-wrong) 5:24 PM ET · 2 min read
- [Retested on real data, a wave rule's miss on a uranium alloy falls from 8.24 to 0.69 meV](https://covalentnpu.com/story-2026-12-29-uranium-alloy-retest-8-to-0-7-mev) 3:15 PM ET · 2 min read
- [Covalent's black hole rule turns a real star's orbit within 0.06% of Einstein's equation](https://covalentnpu.com/story-2026-12-29-black-hole-rule-turns-orbit-of-star-s2) 2:15 PM ET · 1 min read
- [Covalent's wave rule cuts error 61% on a uranium alloy's sideways waves but misses lengthwise ones](https://covalentnpu.com/story-2026-12-29-uranium-alloy-vibrations-grid-rule) 2:15 PM ET · 2 min read
- [A rule learned from satellite pictures finds the wind's direction 10 days of 10, but is 27% slow](https://covalentnpu.com/story-2026-12-29-satellite-pictures-wind-direction-not-speed) 2:15 PM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Tuesday, December 29, 2026
