# With Earth taken out, the other planets' mistakes give its weight back

> Working paper: remove Earth from the solar system, and the mistakes of Mercury, Venus and Mars give back the weight of Earth and Moon, 0.009% off, and Einstein's correction. Open-book test.

Source: https://covalentnpu.com/research-no-earth  
Publisher: Covalent (covalentnpu.com)

Blue and gold bands wound into a spiral around a bright center, cut by one thin dark ring Computed live in your browser. Tap to start a ripple.

**The winding of straight lines by the motion of the planets, with Earth's path left empty** Straight lines painted across the solar system, then left to turn at the speed of the planets. The inside runs ahead and the outside falls behind, so the lines wind up. The thin dark ring is Earth's path, left empty. Drawn from the law that sets the length of each planet's year.

[Research](https://covalentnpu.com/research)

Mohammad Asghar, Covalent, New York

January 1, 2027. Working paper, not peer reviewed.

## Abstract

We removed Earth from a calculation of the solar system and watched what the other planets got wrong. Ten years later, Venus was 57,743 km from its real place. With Earth in, it misses by at most 0.3 km. Then we turned the question around. Given only the places of Mercury, Venus and Mars, with 10 km of random error added, the calculation found an unseen body whose weight is within 0.009% of Earth and Moon together. The same mistakes gave back Einstein's correction to gravity as 0.9986, with an error bar of 0.0016, where 1 is Einstein and 0 is Newton. Our first answer, 0.9937, was wrong because our time steps were too long. The planet table we compared with was itself made with these laws, so the constants are recovered from it. They are not measured afresh from nature.

## 1. Introduction

In 1846 Neptune was found from the mistakes in the path of Uranus. Something unseen was pulling on it, and the pull told astronomers where to look.

We wanted to see how far that idea goes with a planet whose answer we know. Take Earth away on purpose, collect the mistakes, and see which constants can be read from them.

## 2. Data and method

**The rule.**  Every body is pulled by every other one, with Newton's gravity and Einstein's correction. The bodies are the Sun, the eight planets, the Moon and Pluto. The rule is written by hand. It is not a trained model.

**The real places.**  NASA's DE421 planet table [1].

**The start.**  August 12, 2026, the moment of the eclipse, then 10 years forward and 10 years back.

**The search.**  Only Mercury, Venus and Mars are given, every 10 days for six years, with 10 km of random error added. The search tries one extra body of any weight, at any place.

**Marks.**  All marks were written before the runs.

Gold and blue rings around a bright center, pushed out of shape by a small second set of rings on the right

Finding

From its neighbors' mistakes alone, the missing weight came out 0.009% off.

Earth and Moon together, against NASA's planet table, where 1% was allowed. An open-book test: the table already holds the answer.

**The hollow that a planet leaves in the pull of its star.**  Lines of equal pull around a star and one planet, turning together. Alone, the star would have perfect rings. The planet opens a small set of its own and bends all the others. The planet's weight is drawn far too large, so that the eye can see it.

## 3. Results

### 3.1 Everything in

With all bodies in, the largest miss over 20 years was 1.9 km for Mercury, 0.3 for Venus, 1.2 for Earth and Moon together, and 10.8 for Mars. The mark was 100 km. Without Einstein's correction, Mercury misses by 6,223 km.

### 3.2 Earth out

Nobody leaves. Followed for 100,000 years each way, the Sun and the other planets keep their average distances to about four digits, with or without Earth (the Moon was left out of this long run). But they drift from their real places (Table 1), and the Moon becomes a planet of its own, with a year of 328 days. Jupiter also ends 76,165 km away, but that mostly shows the Sun itself wobbling differently.

**Table 1.**  Distance from the real place, ten years after Earth is removed. The Moon stays.

| Planet | Without Earth | With Earth, at most |
|---|---|---|
| Venus | 57,743 km | 0.3 km |
| Mars | 33,749 km | 10.8 km |
| Mercury | 3,335 km | 1.9 km |

The last column is the largest miss over the whole 20 years.

### 3.3 Earth found again

From the three neighbors alone, the missing weight came out as the Sun's divided by 328,870. The table has 328,901 for Earth and Moon together. That is 0.009% off, with an error bar of 0.012%, and the mark was 1%. The place was right within 19,083 km over the six years, about 0.013% of Earth's distance from the Sun.

We then used only the three past years and predicted the next three. The miss was 13.9 km, against 2,559 km for a calculation that does not know about Earth. As a control, we left Earth in and searched again. The best extra body then weighed 0.012% of Earth, close to nothing. At a few badly placed spots the search would have allowed up to 1.5%.

### 3.4 Einstein's correction

The same three planets also carry the correction that Einstein added to Newton's gravity (Figure 1).

**Figure 1.**  How much of Einstein's correction the planets ask for.

### The size of the correction

0 is Newton, 1 is Einstein. From the places of Mercury, Venus and Mars, with 10 km of random error added.

## 4. Discussion

### 4.1 What was different

**The time step.**  Our first answer, 0.9937, lay about four error bars below 1. That looked like a discovery and was not one. With steps of one day, the calculation gives 0.9949 even with no added error. With steps of a quarter day it gives 1.0004.

**The Sun is not a perfect ball.**  With Einstein's correction in, Mercury still missed by 2.0 km. Adding the slight flattening of the Sun cut that to 0.13 km. Fitted from the same mistakes, without added error, the flattening is 1.96e-7, and the table uses 2.0e-7. This was not in our marks. We looked at it afterwards. With 10 km of error added, it cannot be seen.

**The Moon.**  Our plain rule loses the Moon by up to 249 km in 20 years. With Earth's flattening, Einstein's correction between all bodies and the Moon's own shape added, and nothing fitted, the miss is 1.8 km.

**Mars.**  10.8 km are left over. The likely cause is the asteroids, which the table includes and we do not. We have not tested that.

### 4.2 Limits

This is an open-book test. The table was computed with the same laws and fitted to observations, so it already holds the constants that we get back. Nothing here is new physics. It ran on a processor in the cloud and not on the NPU, because these distances need about 12 digits.

## 5. Conclusion

A missing body leaves its weight, its place and the law of gravity written in the mistakes of its neighbors. The mistakes of our own program are written there too, and they have to be removed first.

## Appendix: questions

Questions and corrections: [mohammad@covalentnpu.com](mailto:mohammad@covalentnpu.com)  or [masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu) .

## References

- W. M. Folkner, J. G. Williams and D. H. Boggs. [The Planetary and Lunar Ephemeris DE 421](https://ipnpr.jpl.nasa.gov/progress_report/42-178/178C.html) . IPN Progress Report (2009).

[All research](https://covalentnpu.com/research) [See all results](https://covalentnpu.com/results)
