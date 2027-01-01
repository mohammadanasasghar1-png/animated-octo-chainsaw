# Vibrations in a uranium-molybdenum alloy follow a grid more closely than the smooth wave equation

> Working paper: a grid rule with nothing fitted against 48 measured vibrations in a uranium-molybdenum alloy. 61% less error than the smooth wave equation on sideways waves, 42% less on lengthwise waves.

Source: https://covalentnpu.com/research-alloys  
Publisher: Covalent (covalentnpu.com)

Sharp blue and gold wave crests leaning left, with calm bands ahead of them Computed live in your browser. Tap to start a ripple.

**The dispersion of an impulse in a layered crystal** One tap on a crystal, somewhere off to the right, and the wave it sends to the left, caught at one moment. The long waves lead, and the short ones trail behind because the crystal has layers. The stripes are a backdrop: where they bend, the layers have moved. Drawn from the textbook equation, not from a measurement, and leaned to the left for the picture.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

December 29, 2026. Working paper, not peer reviewed.

## Abstract

We test whether the wave rule used in Covalent's NPU software describes sound in a real crystal. The rule was given one square per layer of atoms, the speed of sound and the layer spacing, with no fitted number. For sideways waves in a uranium-molybdenum alloy, its error was 1.86 meV, against 4.76 meV for the smooth wave equation. For lengthwise waves it was 8.24 meV against 14.09 meV, which misses the mark set beforehand. The measured lengthwise curve bends back down at short waves, and this grid cannot. The physics is about a century old; the test is of our rule.

## 1. Introduction

The textbook wave equation treats a solid as smooth, like water. A crystal is not smooth. Its atoms sit in layers, and waves almost as short as the gap between two layers travel more slowly than the smooth equation says. Physicists have known this for about a century.

Covalent's wave software also works on a grid: each square looks at its neighbors, moves a little, and repeats. On water, the grid is a source of small errors. In a crystal, the grid is really there. This paper asks how close the same rule comes to measured vibrations when one square stands for one layer of atoms.

## 2. Data and method

**Measured data.**  The main data are 48 points for an alloy of uranium with 20% molybdenum, measured with X-rays by Brubaker and others [1]: 19 for sideways waves and 29 for lengthwise waves, along one crystal direction. Table 2 adds the fastest vibrations of nickel, palladium and thorium, quoted from a newer paper [2].

**Predictions.**  Two predictions were made for each wave, from the speed of sound v, the wavelength λ and the layer spacing d alone:

Smooth equation: frequency = v ÷ λ

Our grid: frequency = v ÷ (π × d) × sin(π × d ÷ λ)

The second line is the textbook formula for such a grid. The software's own values follow it to within 1%.

**Pass mark, set beforehand.**  The grid's typical error (root mean square) had to be less than half that of the smooth equation. The predictions were saved before scoring. Two of the 48 alloy values had already been seen while looking for data.

Rows of blue and gold rings, squeezed in some places and stretched in others

Finding

For sideways waves, our grid's error is 1.86 meV, against 4.76 for the smooth wave equation.

That is 61% less error, over 19 measured points in a uranium-molybdenum alloy. On lengthwise waves it is 42% less, 8.24 meV against 14.09.

**The displacement of atoms by a lengthwise wave.**  Each ring is one atom in a square crystal. A wave is passing through, so some rows are squeezed and others stretched. An illustration: the push is drawn far too large, and the alloy's own crystal has a different shape.

## 3. Results

### 3.1 The alloy

Both predictions agree with the data for long waves. They separate as the waves get shorter, and the grid stays closer in both cases (Figure 1, Table 1).

**Figure 1.**  Vibration energy in the alloy. Points: measured by Brubaker and others. Lines: the two predictions, with nothing fitted.

### Sideways waves: 61% less error

MeasuredSmooth equationOur grid

Across: from long waves to the shortest wave the crystal can carry. Up: vibration energy in meV.

### Lengthwise waves: 42% less error

MeasuredSmooth equationOur grid

Across: from long waves to the shortest wave the crystal can carry. Up: vibration energy in meV.

**Table 1.**  Typical error against the measured points, in meV. Lower is better.

| Waves | Our grid | Smooth equation | Less error |
|---|---|---|---|
| Sideways, 19 points | 1.86 | 4.76 | 61% |
| Lengthwise, 29 points | 8.24 | 14.09 | 42% |
| Sideways, short waves only | 2.33 | 5.98 | 61% |
| Lengthwise, short waves only | 10.76 | 18.40 | 42% |

The mark was less than half the error of the smooth equation. Sideways waves met it. Lengthwise waves missed it.

### 3.2 Three pure metals

For the fastest vibration in each metal, the smooth equation was 39% to 76% too high. The grid was 6% to 12% off, some high and some low (Table 2).

**Table 2.**  Fastest vibration along one crystal direction, in THz.

| Metal and wave | Measured | Our grid | Smooth equation |
|---|---|---|---|
| Nickel, lengthwise | 8.56 | 9.51 | 14.91 |
| Nickel, sideways | 6.27 | 6.70 | 10.50 |
| Palladium, lengthwise | 6.70 | 7.12 | 11.17 |
| Palladium, sideways | 4.50 | 4.00 | 6.28 |
| Thorium, lengthwise | 3.47 | 3.18 | 4.99 |
| Thorium, sideways | 2.26 | 2.53 | 3.97 |

### 3.3 On the NPU

The rule ran twice on the NPU for these waves. In each run, 0 of 96,993,280 values were wrong, compared with the same whole-number calculation on a processor.

## 4. Discussion

### 4.1 What was different

The lengthwise curve turns back at about 14 meV and falls to 8. Our grid keeps rising to 25. A likely part of the reason is the pull of atoms further away, which this simple grid leaves out. The rest is unexplained.

### 4.2 Limits

The alloy's speed of sound comes from the same measurement as the points, so only its shorter waves are a real test. Across all six directions of the alloy that were compared, the grid beat the smooth equation in five, which luck alone would do about 11% of the time.

The values for the three metals were not checked against the original experiments, and the paper that quotes them does not say exactly which point they belong to. They carry less weight than the alloy data.

Nothing here says anything about strength, heat, or making a new alloy.

## 5. Retest with fitted strengths

This section was added later on December 29, 2026. The first results above are unchanged. The retest ran in the cloud, not on the NPU.

The first rule left out the pull of atoms further away. The retest added that pull, which is standard crystal physics, and set its strength on the alloy's five other directions. It was then scored on 29 lengthwise measurements [1] it had never been shown. Unlike the first rule, this one has fitted strengths.

**Table 3.**  Typical error on the 29 lengthwise measurements, in meV. Lower is better.

| Rule | Error |
|---|---|
| Retested rule, fitted on other directions | 0.69 |
| Always guessing the average | 2.95 |
| First rule, nothing fitted | 8.24 |
| Smooth wave equation | 14.09 |

It is not a clean sweep. Each direction was then left out in turn, with a new fit each time. Four of the other five came out between 0.75 and 1.49 meV. The sideways waves did not: predicted from the other directions, they are off by 3.42 meV, worse than always guessing the average (2.25), and worse than the first rule (1.86).

## 6. Conclusion

For vibrations, a real crystal is closer to a grid than to the smooth equation, and Covalent's wave rule passes that test for sideways waves. It fails for lengthwise waves in this alloy. The next step is to repeat the test on the full curve of a second crystal, from an original source.

## Appendix: the data

Table A1. All 48 measured alloy points and both predictions, in meV

### Sideways waves

| Position, 0 to 1 | Measured | Our grid | Smooth |
|---|---|---|---|
| 0.075 | 0.97 ± 0.01 | 1.36 | 1.37 |
| 0.125 | 2.29 ± 0.01 | 2.27 | 2.28 |
| 0.175 | 3.07 ± 0.02 | 3.15 | 3.19 |
| 0.2 | 3.76 ± 0.02 | 3.59 | 3.65 |
| 0.2 | 4.06 ± 0.03 | 3.59 | 3.65 |
| 0.225 | 3.86 ± 0.02 | 4.02 | 4.10 |
| 0.275 | 4.71 ± 0.03 | 4.86 | 5.02 |
| 0.3 | 5.67 ± 0.06 | 5.27 | 5.47 |
| 0.35 | 5.74 ± 0.05 | 6.07 | 6.38 |
| 0.4 | 6.81 ± 0.08 | 6.83 | 7.30 |
| 0.5 | 7.42 ± 0.13 | 8.21 | 9.12 |
| 0.5 | 7.64 ± 0.19 | 8.21 | 9.12 |
| 0.6 | 7.73 ± 0.16 | 9.39 | 10.94 |
| 0.6 | 8.29 ± 0.23 | 9.39 | 10.94 |
| 0.8 | 8.25 ± 0.36 | 11.04 | 14.59 |
| 0.8 | 7.99 ± 0.27 | 11.04 | 14.59 |
| 1 | 7.96 ± 0.31 | 11.61 | 18.24 |
| 1 | 8.12 ± 0.80 | 11.61 | 18.24 |
| 1 | 7.55 ± 0.25 | 11.61 | 18.24 |

### Lengthwise waves

| Position, 0 to 1 | Measured | Our grid | Smooth |
|---|---|---|---|
| 0.075 | 3.21 ± 0.04 | 2.98 | 2.99 |
| 0.125 | 5.15 ± 0.05 | 4.95 | 4.99 |
| 0.143 | 5.73 ± 0.03 | 5.65 | 5.70 |
| 0.175 | 6.90 ± 0.06 | 6.89 | 6.98 |
| 0.186 | 7.31 ± 0.06 | 7.31 | 7.42 |
| 0.2 | 7.92 ± 0.06 | 7.85 | 7.98 |
| 0.225 | 8.44 ± 0.07 | 8.79 | 8.97 |
| 0.25 | 9.34 ± 0.10 | 9.72 | 9.97 |
| 0.275 | 9.91 ± 0.10 | 10.63 | 10.97 |
| 0.279 | 10.63 ± 0.23 | 10.77 | 11.13 |
| 0.279 | 10.45 ± 0.23 | 10.77 | 11.13 |
| 0.293 | 10.18 ± 0.10 | 11.28 | 11.68 |
| 0.35 | 12.05 ± 0.79 | 13.27 | 13.96 |
| 0.386 | 12.94 ± 0.20 | 14.47 | 15.39 |
| 0.386 | 12.41 ± 0.21 | 14.47 | 15.39 |
| 0.4 | 12.63 ± 0.28 | 14.92 | 15.95 |
| 0.587 | 13.89 ± 0.30 | 20.23 | 23.41 |
| 0.6 | 14.31 ± 0.36 | 20.54 | 23.93 |
| 0.6 | 14.24 ± 0.24 | 20.54 | 23.93 |
| 0.6 | 14.35 ± 0.67 | 20.54 | 23.93 |
| 0.681 | 13.57 ± 0.34 | 22.27 | 27.16 |
| 0.694 | 13.65 ± 0.19 | 22.51 | 27.68 |
| 0.788 | 11.72 ± 0.17 | 23.99 | 31.43 |
| 0.8 | 11.61 ± 0.22 | 24.15 | 31.90 |
| 0.8 | 11.11 ± 0.21 | 24.15 | 31.90 |
| 0.894 | 8.98 ± 0.16 | 25.04 | 35.65 |
| 1 | 7.78 ± 0.24 | 25.39 | 39.88 |
| 1 | 8.22 ± 0.21 | 25.39 | 39.88 |
| 1 | 8.26 ± 0.19 | 25.39 | 39.88 |

Position runs from the longest waves at 0 to the shortest wave the crystal can carry at 1. Measured values: Brubaker and others, table IV.

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- Z. E. Brubaker and others. [Phonon dispersion of Mo-stabilized γ-U measured using inelastic X-ray scattering](https://arxiv.org/abs/1909.02672) . Physical Review B 100, 094311 (2019).
- [Study of vibrations in transition metals, table 1](https://www.ijsat.org/papers/2024/4/1934.pdf) . IJSAT (2024). Source of the values for nickel, palladium and thorium.

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
