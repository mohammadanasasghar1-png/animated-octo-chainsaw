# Covalent predicts how galaxies bend light from how they spin, with a typical miss of 8.2%

> A number learned from spinning galaxies was carried over, unchanged, to light bent by other galaxies. It landed within about 8%. The visible matter alone misses by 72%.

Source: https://covalentnpu.com/story-2026-12-31-galaxy-spin-predicts-bent-light  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Thursday, December 31, 2026 › Real test · NPU and processor

Real test · NPU and processor

**Covalent**  · 2:50 PM ET, Thursday, December 31, 2026 (New York) · 4 min read

## Abstract

Galaxies spin faster, and bend passing light more, than the pull of their visible gas and stars can explain, and whether one law covers both effects is a long-standing question in astronomy. Covalent presents a test of a known one-number law on the NPU of an AI PC. The number was set only on the spin of 147 galaxies and then used, with nothing refitted, to predict the bending of light around separate, isolated galaxies measured by a public sky survey. Over 32 measurements between about 100,000 and 1 million light-years from the galaxies, the typical miss was 8.2%, compared with 71.9% for gas and stars alone and 31.3% for a standard recipe for unseen matter fixed before scoring. A second recipe, chosen after the scores were known, missed by 12.8%. Over 16 measurements farther out the miss was 8.7%, against 88.9%. In two separate runs the NPU gave 0 wrong of 363,264 values against a processor. Some checks missed: the lightest of four galaxy groups wants a number 32% higher, where 25% was allowed, the points scatter more than their error bars once the farthest are included, and a second team's analysis scatters more than allowed too. The match had been reported by other scientists before, and the test does not settle what causes the extra pull.

**A number set on how galaxies spin predicts how other galaxies bend light, with a typical miss of 8.2%.**  Counting only the gas and stars that can be seen, the miss is 71.9%. Nothing was adjusted between the two tests.

## The problem

The outer parts of galaxies turn too fast. The visible gas and stars do not pull hard enough to hold them. Astronomers have known this for decades, and explain it either with matter nobody has seen or with gravity that behaves differently when it is very weak.

Light offers a second look. A galaxy's pull bends the light of objects far behind it, and more pull means more bending. So a law that works for spin can be checked on light, where it has not been tuned.

## The test

The law has one free number, a very small pull at which the extra effect takes over. Covalent set it from the spin of [147 galaxies](https://arxiv.org/abs/1606.09251) . It was then frozen, and the main pass marks were written down before scoring.

The measured bending comes from isolated galaxies in the KiDS sky survey, [published in 2024](https://arxiv.org/abs/2406.09685) . The points were read off the authors' own chart, which matched the 20 values they also print. Their result is given as a speed: how fast something would circle the galaxy if it felt that pull.

| Typical miss in that speed | About 100,000 to 1 million light-years | 1 to 3 million light-years |
|---|---|---|
| One number from galaxy spin | 8.2% | 8.7% |
| Unseen matter, recipe fixed beforehand | 31.3% | 37.0% |
| Unseen matter, second recipe, chosen after scoring | 12.8% | 38.0% |
| Every speed doubled, near enough (times 2.05) | 42.5% | not quoted |
| Gas and stars only | 71.9% | 88.9% |

Four charts, one for each weight group of galaxies. Measured points sit near the predicted line, far above the line for gas and stars only.

Measured points against the prediction, for four groups of galaxies from lightest to heaviest. A thousand parsecs is about 3,260 light-years. In the gray part, neighboring galaxies may add to the pull.

The typical spin measurement ends about 39,000 light-years from a galaxy's center. The main light measurements reach 24 times farther, and the number still held. It depends a little on which galaxies set it: with the number from only 73 of the 147, the miss is 9.7% near and 10.3% far, and the far one is just over the 10% mark.

## On the NPU

The law ran on the NPU of an AI PC, in two separate runs. Each gave 0 wrong of 363,264 values against a processor. The processor added up the results and did the scoring. No speed gain is claimed.

## What missed

The galaxies were split into four groups by weight, and each was asked which number it would have chosen. All four should fall within 25% of the whole. The lightest group wanted 32% more.

The points also scatter more than their error bars allow once the farthest ones are included. The average squared miss is 2.23 errors, where the mark was 2. Without the far points it is 1.98, a pass by a hair.

Set on light alone, the number comes out 21% higher than from spin. That is inside the mark of 25%, but it rises to 36% if the two nearest distances are left out. A second recipe for unseen matter, added after the scores were known, missed by 12.8% near the galaxies, much closer than the first.

The same day Covalent tried to improve the law itself, on 74 galaxies kept aside. With the law as it is, 39 of the 74 miss by more than 10%. The best change brought the typical miss in spin from 11.4% to 10.7%. The mark was 10%, so none passed.

## What it does not show

This is not a discovery. Others have found that spin and bent light follow the same law, and that was known before the test. It also cannot tell unseen matter from a different kind of gravity.

## In plain words

Visible matter gives far too little pull. One extra number fixes that for spinning galaxies. The same number, untouched, nearly fixes it for bent light too. A rule that works on the question it was built for is useful. A rule that also works on a different question is worth more trust.

## An everyday picture

Put a bowling ball on a mattress. Roll marbles around it, and how fast they circle tells you how heavy the ball is. Then measure how far the mattress sags. If the weight worked out from the marbles also gives the right sag, you have probably understood the ball. Here the circling marbles are the stars, and the sag is what bends the light.

The typical miss is the median: half of the measurements are closer than this, half are farther. A second team's analysis of the same sky survey was also checked: its raw bending is 10.8% stronger than predicted, inside the mark of 21%, but its points scatter more than allowed: an average squared miss of 2.57 errors, where the mark was 2.

### Key numbers

Typical miss, number from spin

8.2%

Typical miss, gas and stars only

71.9%

Measurements

32 near, 16 far

Galaxies that set the number

147

Wrong values on the NPU

0 of 363,264, in each of two runs

Type of test

Open book, known science

Where it ran

The law on the NPU of one AI PC; sums and scoring on a processor

### Words used here

NPU

A chip built for AI, found in AI PCs beside the processor and the graphics chip.

Light-year

The distance light travels in a year, about 9.5 trillion kilometers.

Unseen matter

Matter that would explain the extra pull but has never been observed directly. Often called dark matter.

Open-book test

A test whose answer was already known to science.

### How to read this

The scores are real tests against published measurements. The picture at the top is an illustration drawn from one galaxy's data: the left half turns as its gas and stars alone would make it, the right half as measured.

## More from this front page

- [Fourteen Covalent tests on the NPU match the processor on all 133 million values, twice](https://covalentnpu.com/story-2026-12-31-fourteen-tests-on-the-npu-match-the-processor) 2:43 PM ET · 2 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Thursday, December 31, 2026
