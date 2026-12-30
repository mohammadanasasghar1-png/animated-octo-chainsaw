# The black hole rule, with the pull of gravity added, turns the orbit of the star S2

> Working paper: Covalent's black hole rule turns the star S2's orbit by 12.149 arcminutes a lap, against 12.156 from Einstein's equation. Open-book test.

Source: https://covalentnpu.com/research-star  
Publisher: Covalent (covalentnpu.com)

Blue and gold ovals winding around a small black disc Computed live in your browser. Tap to start a ripple.

**The relativistic precession of an elliptical orbit around a black hole** Ovals around a black hole, each one turned a little from the last. S2's own turn is about a fifth of a degree on each lap, far too small to see, so the turn here is drawn much larger. This rule ran in the cloud and is not yet tested on the NPU.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

December 29, 2026. Working paper, not peer reviewed.

## Abstract

We test whether the rule behind Covalent's black hole picture also describes a real star. S2 circles the black hole at the center of our galaxy, and its orbit turns a little on every lap. Our rule turns it by 12.149 arcminutes, against 12.156 from Einstein's equation. Astronomers measured 1.10 ± 0.19 times Einstein's value, which is 0.5 error bars from our answer. Newton's gravity alone gives 0, which is 5.8 error bars away. This was an open-book test: the answer was known beforehand. The work ran in the cloud, not on the NPU.

## 1. Introduction

In Newton's gravity, a planet or a star repeats the same oval forever. In Einstein's, the oval itself turns a little on every lap. In 2020, the GRAVITY Collaboration measured that turn for S2, a star that takes about 16 years to circle the black hole at the center of our galaxy [1].

Covalent's black hole picture follows rays of light with small steps, each using only the gravity where the ray is. This paper asks whether the same steps, with the ordinary pull on a star added, give the right turn for S2.

## 2. Data and method

**Data.**  The size and shape of the orbit and the mass of the black hole come from the published measurements [1]. S2 passes the black hole at 119 times the distance from the Earth to the Sun, about 1,400 times the black hole's radius.

**Rule.**  With w for how close the star is, and p for the size of the orbit measured in black hole radii, each step uses:

bend of the path = 1 − w + (3 ÷ 2p) × w²

The last term is Einstein's. Without it, the rule is Newton's. The picture of light uses the same rule without the 1. The steps used 32-bit whole numbers, 1,024 to a lap.

**Expectation.**  The rule and the expected answer were written down before the run.

Bands of blue and gold fanning out from a small black disc, with a thin pale oval across them

Finding

Our rule turns the star's orbit by 12.149 arcminutes a lap. Einstein's equation says 12.156.

Measured: 13.4 ± 2.3. Newton's gravity alone gives 0. The answer was known before the test.

**Equal intervals of time along the orbit of S2.**  The pale line is the oval of S2, in its measured shape. Every band of color is the same length of time. Thin bands: the star is far away and slow. Wide bands: it is close to the black hole and fast. The black disc is drawn much larger than the real one.

## 3. Results

The rule turned the orbit by 12.149 arcminutes a lap, 0.06% below the textbook value of 12.156.

**Figure 1.**  How far the orbit turns on each lap.

### Turn per lap

Arcminutes per lap. One arcminute is a sixtieth of a degree. The measurement is published as 1.10 ± 0.19 times Einstein's value, which is 13.4 ± 2.3 here.

## 4. Discussion

### 4.1 What was different

Our rule falls 0.007 arcminutes short of the textbook value. That is about 330 times smaller than the measurement's own uncertainty, so the data cannot tell the two apart.

### 4.2 Limits

The measured answer had been read before the test, and the orbit's size comes from the same measurements. The result confirms our calculation, not Einstein. The star was not followed on the NPU.

## 5. Retest with newer measurements

This section was added later on December 29, 2026. The first results above are unchanged. The retest ran in the cloud, not on the NPU.

A 2024 study [2] measured the turn of star orbits around the same black hole again. The rule is within 1.3 error bars of each of its three results. These results were read before the test, so this one is still open book.

**Table 1.**  Turn per lap, as a multiple of the value from Einstein's equation.

| Stars | Measured | Our rule |
|---|---|---|
| S2, all its data | 0.92 ± 0.13 | 0.9994 |
| S2, newest instrument only | 1.02 ± 0.23 | 0.9994 |
| Four stars together | 1.14 ± 0.11 | 0.9994 |

## 6. Conclusion

One extra term turns the rule for light into a rule for a star, and it gives the turn that was measured. The next step is a closed-book test: a star whose result nobody here has looked up.

## Appendix: the numbers

**Table A1.**  Turn per lap and distance from the measurement.

| Source | Arcminutes per lap | Error bars from the measurement |
|---|---|---|
| Our rule | 12.149 | 0.5 |
| Einstein's equation | 12.156 | 0.5 |
| Newton's gravity alone | 0 | 5.8 |

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- GRAVITY Collaboration. [Detection of the Schwarzschild precession in the orbit of the star S2 near the Galactic centre massive black hole](https://arxiv.org/abs/2004.07187) . Astronomy and Astrophysics (2020).
- [Orbits of stars around the Milky Way's central black hole, 2024 study](https://arxiv.org/abs/2409.12261) .

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
