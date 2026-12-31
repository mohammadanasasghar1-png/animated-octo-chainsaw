# Covalent rebuilds a missing day of the Sun with 65 to 71% less error than copying the nearest day

> Five days in August, removed one at a time and rebuilt. The error fell by 65 to 71% on every one, and three different chips agreed.

Source: https://covalentnpu.com/story-2026-12-30-missing-day-of-the-sun-rebuilt  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Wednesday, December 30, 2026 › Real test · Three chips

Real test · Three chips

**Covalent**  · 4:13 AM ET, Wednesday, December 30, 2026 (New York) · 2 min read

## Abstract

Satellites photograph the Sun around the clock, but pictures go missing, and the easiest repair is to copy the nearest day, which is wrong because the Sun turns. Covalent presents a test of rebuilding a missing day from the days on both sides, using public ultraviolet pictures from the GOES-19 satellite taken August 9 to 15, 2026. Each of the five middle days was taken out in turn, rebuilt, and compared with the real picture. The error was 65 to 71% lower than that of copying the nearest day, on 5 of 5 days; a second satellite and a second color gave 57 to 71%. Run on one AI PC, the NPU, the graphics chip and the processor each cut the error by 64 to 70%, and they differed from one another only by rounding. The NPU was not faster. What remains of the error looks like real change on the Sun from one day to the next.

A missing day of the Sun can be rebuilt with about a third of the error of copying the day beside it. Covalent took out one day of satellite pictures at a time, rebuilt it from the days before and after, and compared the result with the picture that had been hidden. Allowing for the Sun's known turning is standard practice; the test measures how well it does.

| Error in brightness, natural logarithm | Rebuilt day | Nearest day copied |
|---|---|---|
| Five days, server processor | 0.213 to 0.259 | 0.708 to 0.741 |
| Same days on the PC: an NPU, a graphics chip and a processor | 0.218 to 0.267 | 0.709 to 0.746 |

The pictures are public. They come from [NOAA's GOES satellites](https://registry.opendata.aws/noaa-goes/) , which watch the Sun in ultraviolet light. The dates run from three days before the August 12 eclipse to three days after.

## Three chips, one Sun

A slightly different version of the calculation ran twice on each chip of one AI PC. The NPU's typical gap from a 15-digit answer was 0.00021 in the same unit, against 0.00001 for the other two. That is rounding, and about 1,000 times smaller than the error that remains in the rebuilt day. The NPU took 9.6 to 10.0 seconds and the processor 6.1, so there was no speed win. The graphics chip paused for heat and has no clean time.

## What missed

Alongside the rebuilt days, the Sun's size was measured. From the edge of its ultraviolet glow the radius came out at about 705,000 kilometers, 1.3% above the textbook's 696,000, where 1% was allowed. In ordinary visible light it came out at 695,980. The ultraviolet edge is hot gas that sits above the surface.

The error left in the rebuilt days was then checked over 21 days for spots that go wrong again and again. There were none. It behaves like fresh change each day, which no rule that only turns the Sun could foresee.

## In plain words

Think of a spinning globe with stickers on it. If one photo is lost, the photos before and after show where each sticker must have been. What they cannot show is a sticker that someone added overnight. On the Sun, that is new activity.

### Key numbers

Error cut, against copying the nearest day

65 to 71%

Days tested

5 of 5 improved

NPU time

9.6 to 10.0 seconds

Processor time

6.1 seconds, one clean run

Where it ran

Server processor, then one AI PC

### Words used here

Ultraviolet

Light with more energy than the eye can see, which shows the Sun's hot outer gas.

GOES

A family of United States weather satellites that also watch the Sun.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [On the NPU, Covalent's Lattice reads a puzzle-game screen 2.4x faster than on the processor](https://covalentnpu.com/story-2026-12-30-lattice-reads-puzzle-games-2-4x-faster-on-the-npu) 6:36 AM ET · 3 min read
- [← Back to Headlines](https://covalentnpu.com/headlines) All of Wednesday, December 30, 2026
