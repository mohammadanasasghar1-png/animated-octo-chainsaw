# A rule learned from satellite pictures finds the wind's direction on 10 days of 10

> Working paper: ten days of NOAA GOES-19 pictures. The learned rule finds the wind's direction on every day, and a better tracking rule brings the speed to 91% and 108% of what weather balloons measure.

Source: https://covalentnpu.com/research-satellite  
Publisher: Covalent (covalentnpu.com)

Blue and gold streams flowing and turning from left to right Computed live in your browser. Tap to start a ripple.

**Ten days of atmospheric flow, drawn from NOAA wind data** The wind over ten days, from December 19 at the left to December 28 at the right. The directions come from NOAA's winds, blended together, with their northward part drawn 2.2 times too strong so the turns show.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

December 29, 2026. Working paper, not peer reviewed.

## Abstract

We test whether a simple rule about neighbors, learned only from satellite pictures, picks up the wind. Over ten days of water vapor pictures from NOAA's GOES-19, the direction it learned was within 10° of NOAA's own winds on 10 of 10 days. Its forecast was the best of three simple ones 5 minutes ahead on all ten days, but 30 minutes ahead on only 8, where 9 were needed. The test therefore missed its mark. The learned speed was 27% too low. A later test, added on January 1, 2027, found the cause, which was our own tracking rule. Following small, clear features instead gives 91% and 108% of the speed that weather balloons measure, where the old rule gave 71% and 82%. The work ran in the cloud, not on the NPU.

## 1. Introduction

Real data is messier than simulated water. Clouds and water vapor move with the wind, but they also grow, fade and pass over each other at different heights.

In [the learned rule paper](https://covalentnpu.com/research-learned-rule) , the form of the equation was given. Here, nothing was: no equation and no word about wind. This paper asks whether a rule about neighbors, learned from the pictures alone, finds the wind anyway.

## 2. Data and method

**Data.**  NOAA's GOES-19 satellite photographs water vapor over the United States every five minutes [1]. The test used five hours of pictures on each of ten days, December 19 to 28, 2026.

**Method.**  Each day, the rule learned from the first three hours and was then frozen. It had to forecast the pictures that followed.

**Pass mark, set before the ten days were downloaded.**  Two conditions, each on at least 9 of 10 days: a smaller error than both simple forecasts, 5 and 30 minutes ahead; and a typical direction within 10° of NOAA's winds.

**Baselines.**  "Nothing moves", and a simpler learned rule.

Blue and gold stripes leaning over and curling, further along at the top than at the bottom

Finding

The learned direction was within 10° of NOAA's winds on 10 of 10 days.

A better tracking rule then brought the speed to 91% and 108% of what weather balloons measure, up from 71% and 82%.

**The shearing of cloud by wind that changes with height.**  These stripes began as straight, upright lines. The wind carried their tops further than their bottoms. If a satellite sees one height and the air moves at another, the speed comes out wrong. Drawn from a made-up wind, to show the idea.

## 3. Results

### 3.1 Direction

The learned direction was within 10° of NOAA's winds on 10 of 10 days. The typical gap ran from 1.3° to 9.3°.

**Figure 1.**  Directions the rule learned from the pictures alone (gold), on December 29, 2026, 1:01pm ET. This was a first look before the ten-day test.

Water vapor over the United States in blue and white, with gold arrows pointing east and northeast

**Atmospheric water vapor, with the directions of motion inferred by the learned rule** Water vapor data: NOAA GOES-19. NOAA does not endorse this work.

### 3.2 Forecast

Five minutes ahead, the rule won every day. Thirty minutes ahead, it lost on December 19 and 20, the days with the fastest winds.

**Table 1.**  Days on which the rule had the smallest error of the three forecasts.

| Ahead | Days it was best | Needed |
|---|---|---|
| 5 minutes | 10 of 10 | 9 |
| 30 minutes | 8 of 10 | 9 |
| 60 minutes | 8 of 10 | not set |

## 4. Discussion

### 4.1 What was different

The learned speed was below NOAA's on every one of the ten days, by 27% at the median. Resampling the days gives a range of 20% to 34%. We expected the height of the wind to explain it, and it does not. The gap grows with wind speed.

An hour ahead, the forecast went badly wrong on December 19 and 20, with errors of 17 and 22 kelvin.

### 4.2 Limits

NOAA works out its winds from the same pictures, so this is not a fully independent check. Ten winter days and one region are a small sample. The rule is not a weather forecast to rely on, and it has not run on the NPU.

## 5. Retest of the speed

**Correction, January 1, 2027.**  The reason given below is wrong. We suggested that the moving air sits about 2 km lower than the picture's height label. A new test ruled that out: with the humidity measured by each balloon in July, the layer that lights the picture sits at the picture's own height, and the 2 km shift fails in July (4 of 9 days within 20%) and in April (5 of 9). The cause was our tracking rule, which learns one motion for a whole patch of picture. Following small, clear features at the picture's own height gives 0.91 of the balloon speed on December 9 to 17 (old rule 0.71, 128 comparisons) and 1.08 on April 9 to 17 (old rule 0.82, 104 comparisons). Both marks, written beforehand, were met. This test ran in the cloud, not on the NPU.

This section was added later on December 29, 2026. The first results above are unchanged. The retest ran in the cloud, not on the NPU.

The first test compared the learned wind with winds NOAA works out from the same pictures. The retest used weather balloons [2], which measure the wind directly. Over 169 comparisons on nine days, the learned speed is 24% too slow, still a miss.

The likely reason is height. Section 4.1 ruled height out, but it relied on the picture's own height label, and that label may point too high. Taking the air about 2 km lower, a number fitted on those nine days, was then tested on nine new days.

**Table 2.**  Learned speed against weather balloons on nine new days, 170 comparisons.

| Height used | Speed at the middle | Days within 20% |
|---|---|---|
| About 2 km lower | 3% too slow | 7 of 9 |
| The picture's own height label | 27% too slow | 3 of 9 |

With the lower height, resampling the days gives a range from 18% too slow to 6% too fast. That the height label is too high is likely, not shown.

## 6. Conclusion

A rule about neighbors can find the wind's direction from pictures alone. It cannot yet be trusted for speed, or for half an hour ahead on windy days. The next step is to find out why it is slow.

## Appendix: day by day

Table A1. All ten days

| Day, 2026 | Direction gap | Speed too low by | Error at 30 min: ours | Simpler rule | Nothing moves |
|---|---|---|---|---|---|
| Dec 19 | 1.5° | 35% | 1.80 K | 1.71 K | 2.06 K |
| Dec 20 | 1.3° | 13% | 2.20 K | 2.09 K | 2.43 K |
| Dec 21 | 3.8° | 14% | 1.01 K | 1.26 K | 1.77 K |
| Dec 22 | 8.3° | 36% | 0.71 K | 0.91 K | 1.46 K |
| Dec 23 | 4.4° | 22% | 1.13 K | 1.36 K | 2.07 K |
| Dec 24 | 5.7° | 35% | 1.11 K | 1.18 K | 1.89 K |
| Dec 25 | 5.4° | 39% | 0.87 K | 0.97 K | 1.45 K |
| Dec 26 | 4.6° | 32% | 0.42 K | 0.45 K | 0.92 K |
| Dec 27 | 5.9° | 32% | 0.75 K | 0.88 K | 1.41 K |
| Dec 28 | 9.3° | 45% | 0.32 K | 0.36 K | 0.71 K |

K is kelvin, the unit of the temperature in the pictures. Each row is a median or a root mean square for that day.

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- NOAA. [GOES-19 images and derived winds](https://registry.opendata.aws/noaa-goes/) . Open data.
- NOAA and NASA. Weather balloon archives. Open data. NOAA and NASA do not endorse this work.

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
