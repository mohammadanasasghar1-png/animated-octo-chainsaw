# Work Log

> Every technical test Covalent has run, dated, with what it showed and its baseline.

Source: https://covalentnpu.com/worklog  
Publisher: Covalent (covalentnpu.com)

Engineering record

104 dated technical results on models, power grids, batteries and the scheduler. Updated January 1, 2027, 11:03 PM ET

32 mazes at once

**Real test** : ran on real data or real hardware. **Sim** : a bit-exact simulation of the chip, not timed on it. **Analogy** : an idea mapped onto data and tested statistically. Every speed or energy multiple names its baseline.

## Since December 17

The newest tests, newest first, wins and losses

- Jan 1

ModelsA second race to find the right piece of text, now on whole Wikipedia pages gathered by a chatbot's own search, server processor, pages never seen. Added to that search, Ripple misses **half as many**  table answers: 9.0 of 100 against 17.8. In ordinary text it misses 15% fewer, 17.0 against 20.1, where the mark was 20%, so that part missed. On 60 new questions on one AI PC it found 43, against 39 for the search alone, just at the mark. A plain standard model trained the same way does as well, 43 too, so the gain comes from the training and not from Ripple's design. Real testMissed
- Jan 1

Models on the NPUARC-AGI-3 again, the 25 public puzzle games with 183 levels, now with a rule that plans whole routes. With Ripple saying what can be touched it finishes **7.4 levels**  a run, against 6.2 for the rule alone, 60 fresh runs each on a server processor, and 4.2 for Ripple on December 30. On an NPU it finished 8.0, against 7.7 on the processor, 10 runs each, within luck. The score is still tiny: 0.67, where a human player is 100. The planner was fixed once after its first scores. With 4,000 moves a game Ripple does not help: 21.7 levels against 23.3 for the rule alone, three runs each. None of eight models could guess the goal well enough to help. Real testDone
- Jan 1

Models on the NPUA small open language model writes a chatbot's answers on the NPU in **5.3 seconds**  each, against 29.8 and 41.2 for two larger open models on the graphics chip of the same PC. Same 8 questions, one run each: 5 of 7 right on the NPU, 6 of 7 for both larger ones, and too few to rank them. The models differ in size and a heat limit slowed the graphics chip, so this compares setups, not chips. Two start settings cut the small model's memory from 7.2 to 3.3 GB. None of the three is our own model. Real testDone
- Jan 1

ModelsFinding the piece of a Wikipedia page that answers a question, 3,000 questions from pages never seen, server processor. Added to a plain word search, Ripple misses **37% fewer**  of the right table pieces: it puts 78.6 of 100 first, against 65.9 for the search alone and 70.9 with a small transformer. In paragraphs it misses 12% fewer, 80.3 against 77.7 and 79.4. The mark was 20% fewer on both, so paragraphs missed it. Average of three runs, equal training time. Pointing at the exact answer is still weak: 14 of 100 in paragraphs, 8 in tables. Used in a chatbot on one AI PC, where it must choose among several pages, it found the right text for 25 of 40 questions, against 24 for the search alone, which could be luck. Real testMissed
- Jan 1

ModelsForecasting the heat of an AI PC for the next 60 seconds, on its processor. In the first live run Ripple was typically 2.89 °C off, **53% closer**  than Newton's cooling rule at 6.16, on only 7 stretches. Guessing "no change" did better than both, 1.42. On 32 older stretches it had not seen, Ripple was 2.50 °C off, against 3.02 for "no change" and 7.54 for Newton's rule; the mark was 2.0, so it missed. We also forecast that one busy core would never reach 64 °C, and it did in 3.0 and 4.7 seconds. Correction, checked that night: Newton's rule had been set up from older logs where a guard cut the cooling short. Refitted on this run, each stretch scored unseen, it is 1.36 °C off on the six cooling stretches, against 1.91 for Ripple, which was not refitted. Real testMissed
- Jan 1

Models on the NPUPower flow on PF-Delta, the public 118-bus benchmark, trained on one AI PC for 20 minutes each: Wire Ripple has **34% less error**  than a transformer, 1.86 against 2.84 MVA per bus, average of two runs. Equal time, not equal steps: the transformer got through 3 to 5 times fewer. On the NPU, rewriting one step with the same math brought Wire Ripple from 6.04 to 2.17 MVA, 22% below the transformer there. Speed is a loss: 4.9 ms per case on the NPU, 1.4 ms on the processor. One step of the standard solver reaches 2.0 with no model at all. Real testDone
- Jan 1

Physics on the NPUA turning pull gathers clouds of gas into an outer ring in **9 of 9**  cases, against 0 of 3 when the pull stands still. It ran on the NPU, and two fresh starts gave the same 9,216,000 values. Rings made this way are known science. No inner ring formed, so the test missed its mark and says nothing about the 2.28 spacing of real ring galaxies. With no pull at all the clouds drifted 1.63% in the worst case, over our 1% limit. Real testMissed
- Jan 1

Physics on the NPURipple's learned rule for galaxy edge speeds, run on the NPU, 147 galaxies each predicted only by models that had not seen it. The typical miss is **8.12%** , against 8.52% for the same models on a processor and 9.88% for the one-constant formula. NPU and processor differ by 0.3% in the middle; the lower miss is rounding, not a better rule. 0 of 5,880 repeat calls changed. Speed is a loss: 3.9 to 5.2 ms per galaxy on the NPU, against 0.9 ms on one processor core. Real testDone
- Jan 1

Physics in the cloudWhy do some galaxies have two rings? In 107 real ones the outer ring is typically 2.28 times as wide as the inner one. Three simple rules tried, server processor, none passed: sound in a struck block of silver gives **2.27** , but five other elements fit as well; unseen matter falling from rest gives 2.00; a turning pull gives 2.64. Each misses a typical galaxy by 12% or more, and the mark was 10%. Real testMissed
- Jan 1

ModelsCan a learned rule predict how fast the edge of a galaxy turns, with no formula given? 147 galaxies, each predicted only by models that had not seen it, server processor. Ripple has a middle miss of **8.3%**  and Lattice 8.8%, against 9.9% for the one-constant formula. The lead is too small to rule out luck, so the mark was missed. The same models found no useful rule for falling balls, chip timing or changing chip scores, and on three metals a simple fit by hand did better than the models we picked. Real testMissed
- Jan 1

Physics in the cloudThe Sun from two angles, 67 degrees apart, server processor. The brightest ring of its ultraviolet glow is the same size from the side as from Earth within **0.14%**  for one satellite and 0.25% for another; the mark was 0.5%. Could a small black hole hide inside? The Sun's 21 measured tones show no sign of one, but they are a weak test: they allow up to 0.03% of the Sun's mass, or 1.5% with the loosest handling of its surface, where published full models allow a millionth. Known physics. Real testDone
- Dec 31

Physics in the cloudThe Moon's path over 20 years, compared with a NASA planet table, server processor. Our plain gravity rule was 249 km off at most. With Earth's flattening, Einstein's correction and the Moon's own shape added, nothing fitted, it is **1.8 km off** ; the mark was 25. All of it is known physics. Real testDone
- Dec 31

Physics in the cloudTake Earth out of the solar system and see what the other planets get wrong, server processor. Venus ends 57,743 km from its real place after ten years; with Earth in, it misses by at most 0.3 km. From the misses of Mercury, Venus and Mars alone, the weight of Earth and Moon together came back **0.009% off**  the published one, where the mark was 1%. The same three planets, Mercury most of all, gave Einstein's correction as 0.9986, error bar 0.0016, where 1 is Einstein and 0 is Newton; our first answer, 0.9937, came from time steps that were too long. An open-book test: the planet table we compared with already has both built in. Real testDone
- Dec 31

Physics in the cloudThe satellite wind that came out too slow: the cause was our own rule, which averaged whole patches of cloud. Following clear cloud features instead gives **91% and 108%**  of balloon speed on nine days in December and nine in April, against 71% and 82% with the old rule, 232 comparisons, server processor. The mark was 85 to 115%. A further check on July days, after the fact, gives 91%. Real testDone
- Dec 31

Physics in the cloudPulls from atoms further away, tried on a second alloy, iron and palladium, server processor. Two wave branches kept hidden come out **2.4% and 8.6%**  of the highest frequency off, against 31.5% and 28.0% for guessing the average; the mark was 10%. Thin data: four other branches had too few points to count, and two of those were far off. The physics is known. Real testDone
- Dec 31

Physics in the cloudDo pulls from atoms further away also explain the top vibration of nickel, palladium and thorium, which our one-layer rule had 6 to 12% off? Mostly, but a miss: a second layer gives the right direction for all six gaps and the right size for **4 of 6** , where 5 were needed. This was the second try, server processor. Real testMissed
- Dec 31

Physics in the cloudDo better published tilts and distances fix the nine galaxies that do not fit? A miss: **1 of 9**  now fits, NGC 24, where the mark was 5. Independent values could be found for five of the nine. Eight stay open. Real testMissed
- Dec 31

Physics on the NPUCould unseen matter falling through a galaxy, like a drop hitting the ocean, explain the galaxies that do not fit? No: with a hit, **0 of 8**  land within 10% of their measured speed at a point kept hidden, against 1 of 8 without one; the mark was 5 of 8. Over 116 galaxies the middle miss is 9.4% with a hit and 9.7% without. The ripples ran twice on the NPU, 0 wrong of 1,048,576 values, and a processor did the fitting and scoring. Hidden lumps making ripples in galaxies is known science. Real testMissed
- Dec 31

Physics on the NPUWas our short galaxy formula cutting a corner? We let the pull spread through space step by step instead, for all 147 galaxies: the speeds come out **1.1% from the formula** , the middle value. So the galaxies that do not fit still do not: 1 of 9 lands within 10% of its measured speed, the same one as before, where the mark was 5 of 9. Two starts on the NPU, 0 wrong of 24,576,000 values checked. An open-book test of known science. Real testMissed
- Dec 31

Physics on the NPUCan another rule bring galaxy speeds closer than one fixed constant? A miss: the best of them lets the constant change with how tightly the stars are packed, and is **10.7% off**  on 74 galaxies it had not seen, against 11.4% for the fixed constant; the mark was 10%. The leftover has a pattern: among 60 galaxies with more gas than stars, the 20 thinnest are predicted 16.7% too fast. Others have reported it, and the cause is open. The rules ran twice on the NPU, 0 wrong of 66,180,096 values, with no speed gain: 2.35 ms a call, against 1.98 ms on the processor. Real testMissed
- Dec 31

Physics on the NPUFourteen physics and planning tests on the NPU of an AI PC, two starts each. Ten had run before, among them mazes, water waves and a black hole: **0 wrong of 117,485,056 values**  per start against a processor, and nothing changed since December 29 and 30. Four ran on the NPU for the first time, the star S2, galaxy speeds, raindrops and satellite winds: 0 wrong of 15,455,232. This checks the chip, not nature: gaps between a rule and measurement stay as they were. Real testDone
- Dec 31

Models on the NPUA fault: now and then the NPU returns a score left over from the question before. In 3,600 question runs per model it happened in **17 with Ripple** , 17 with the first Spanner, 4 with the fixed Spanner and 9 with Lattice. No answer changed. The old value is held below our own program; the cause is still open. Real testDone
- Dec 31

Physics on the NPUHow strongly isolated galaxies bend light, predicted with the one constant set on galaxy speeds, unchanged. The rule ran on the NPU twice, 0 wrong of 363,264 values, and a processor did the sums and the scoring. Median miss **8.2%**  on 32 public measurements, in the speed the bending implies; the mark was 10%, and gas and stars alone miss by 71.9%. Two marks were missed: the lightest of four galaxy groups wants a constant 32% higher, where 25% was allowed, and the farther points scatter more than their error bars. The constant came from all 147 galaxies; with the one set on 73, the far points are 10.3% off, just past the mark. An open-book test of known science. Real testDone
- Dec 30

Models on the NPUSpanner answered 10 of 120 test questions differently on the NPU than on the processor of the same PC. After a fix the two agree on **120 of 120** , in three passes, and on 498 of 500 in a wider set; the two left are near ties. No speed win: 2.5 to 2.6 ms a question on the NPU, against 1.18 ms on the processor. Real testDone
- Dec 30

Models on the NPUARC-AGI-3, 25 public puzzle games that come with no instructions, 183 levels. Every score is low: under 1, where a human player is 100. Ripple finishes **4.2 levels**  on average over three trainings, against 3.2 for a plain image model, 3.5 for a small transformer and 1.7 with no model. It played the same on an NPU as on a processor, 4.8 and 4.9 levels for one training. The mark was to beat a simple color-and-size rule, and it was missed: the rule gets 3.7, too close to call, and leads when each game allows 4,000 moves, 21 against 18 to 20. Real testMissed
- Dec 30

Models on the NPUReading one game screen, NPU against processor in the same PC, middle of 200 screens. Lattice takes **2.8 ms**  on the NPU, against 6.6 to 7.0 ms at the processor's best setting. Ripple is slower on the NPU, 4.5 ms against 2.8 to 2.9. The two chips pick the same top move on 94 to 97% of screens, and the mark was 98%, so that part missed. Energy was not measured. Real testDone
- Dec 30

Physics on the NPUThe same pictures of the Sun, rebuilt on an NPU, a graphics chip and a processor in one PC, two runs each. The three agree apart from rounding: the NPU is typically **0.00021**  from a 15-digit answer, in log brightness, against 0.00001 for the other two, and it matches an exact copy of its own arithmetic on all 2,895,872 numbers. The NPU was not faster: 9.6 to 10.0 seconds against 6.1 on the processor. The graphics chip has no clean time, because it paused for heat. Real testDone
- Dec 30

Physics in the cloudThe size of the Sun, measured on public satellite pictures from seven days in August, server processor. In visible light its radius is **695,980 km** , against 696,000 km in the textbook. From the brightest ring of its ultraviolet glow it came out 1.3% too large, and the mark was 1%, so that part missed: the glow sits above the surface. The camera scale was partly set on the Sun, so this is not a fully independent check. Real testDone
- Dec 30

Physics in the cloudA missing day of the Sun. One day of ultraviolet pictures is taken out and rebuilt from the days on both sides, server processor. The rebuilt day is **65 to 71% closer**  to the real one than a copy of the nearest day, on 5 of 5 days. Real testDone
- Dec 29

Physics in the cloudThe outer spin speed of 147 galaxies, public measurements, server processor. Predicted from their gas and stars alone, speeds come out **51.7% too slow** , the middle value, a mystery long known to science. With one constant set on half the galaxies, 74 it had not seen are 11.4% off, against 53.3% without it. The mark was 10%, so this is a narrow miss. An open-book test. Real testMissed
- Dec 29

Physics in the cloudBalls falling in a crowded water tank, nine lab runs, server processor. The rule makes the crowd **0.9% faster**  than one ball alone; 17.9% was measured. That is 17.0 points off on average, and the mark was 8.9, so it missed. Corrected on December 30: a first version gave 10.6%, but its balls could sit inside each other. In rain at 10 mm an hour that first version changed the speed by only 0.01%; the rain runs have not been repeated. An open-book test. Real testMissed
- Dec 29

Physics in the cloudThe raindrop miss, tested again with the thickness of air added, server processor. Drops of 0.1 to 1.8 mm are now within **8.7%**  of the measured speeds, and a 1 mm drop is 4.4% too slow, where it was 13.9% too fast. Large drops still miss narrowly: 10.2% off at worst, and the mark was 10%. Real testDone
- Dec 29

Physics in the cloudThe Sun as a plain ball of gas with its mass and size, against 21 of its measured tones, server processor. Average spacing between tones: **124.8 microhertz** , against 135.3 measured, 7.7% low; the mark was 10%. Every single tone is about 8% low. An open-book test, and the physics is known. Real testDone
- Dec 29

Physics in the cloudTop speed of a falling raindrop with one fixed drag number, against speeds measured in 1949, server processor. A miss: **13.9% too fast**  at 1.0 mm, where the mark was 10% from 1 to 3 mm. Drops from 1.2 to 4.6 mm are within 10%. Adding the thickness of air brings 0.1 to 1.8 mm within 9% but makes the largest drops worse. Real testMissed
- Dec 29

ModelsNested brackets, three levels deep, run again on a server processor: 2,000 unseen puzzles, 10 minutes of training. Ripple **49.8%**  right, mean of three runs; Lattice 46.8% and transformer 34.7%, one run each. A rule that ignores the brackets gets 31.4%. December 25 gave 49.1, 47.0 and 35.1%. Real testDone
- Dec 29

Physics in the cloudThe wind speed miss, tested again against weather balloons, server processor. At the picture's own height it is still a miss: 24% too slow, 169 comparisons. With the air taken about 2 km lower, one number fitted on those nine days and then frozen, nine new days give **97% of balloon speed** , 170 comparisons, against 73% at the old height on the same days. Correction, December 31: lower air is not the cause. It does not hold in July, and a fault in our own tracking rule explains the gap. Real testDone
- Dec 29

Physics in the cloudThe lengthwise miss in the uranium-molybdenum alloy, tested again, server processor. A corrected rule, set on part of the data, has a typical error of **0.69 meV**  on 29 measurements it was never shown, against 8.24 before. One other direction is still 3.42 meV off. The physics is known. Real testDone
- Dec 29

Physics in the cloudThe orbit of the star S2 against a newer study from 2024, server processor. The rule is within **1.3 error bars**  of all three of its results; Newton's gravity alone is 4.5 to 10 error bars off. An open-book test. Real testDone
- Dec 29

Physics on the NPUA wave rule learned from 12 simulated waters, then frozen and tested on 20 it had never seen. Largest gap after 400 steps: **0.0061%**  of the wave's peak, against 0.0074% for a rule set by hand and 118% for one average wave speed; the mark was 1%. On the NPU, 0 of 655,360 values were wrong in each of five runs. No speed win: 3.0 to 3.4 ms on the NPU, 1.7 to 4.0 ms on four processor threads. Real testDone
- Dec 29

Physics on the NPUVibrations measured in a uranium-molybdenum alloy, against a grid rule with nothing fitted. Sideways waves passed: error **1.86 meV** , against 4.76 for the smooth wave equation. Lengthwise waves missed the mark set beforehand: 8.24 meV against 14.09. The physics is known; the test is of the rule. Real testDone
- Dec 29

Physics in the cloudA rule learned only from satellite water vapor pictures, ten days, server processor. A miss: best of three simple forecasts 30 minutes ahead on **8 of 10 days** , where 9 were needed. Five minutes ahead it was best on all ten. Wind direction was within 10 degrees of NOAA's own on 10 of 10 days, but the learned speed was 27% too low and the cause is open. Real testMissed
- Dec 29

Physics in the cloudThe turn of the orbit of the star S2 around our galaxy's black hole, server processor: **12.149 arcminutes**  a lap, against 12.156 from Einstein's equation, 13.4 ± 2.3 measured, and 0 from Newton's. An open-book test: the answer was known beforehand. Real testDone
- Dec 29

Physics on the NPULight bending around a black hole, 1,600,000 rays in two runs, each checked at three points: **0 wrong of 4,800,000**  against the same whole-number calculation on a processor. For 32,768 rays the NPU is slower: 1.21 ms, against 0.93 ms on one processor thread and 0.21 ms on 16. Real testDone
- Dec 29

Physics on the NPUThe wave equation for 400 steps, five runs with one drip and five with 32: **0 wrong of 32,768 heights**  each time against the same whole-number calculation on a processor. One drip takes 3.35 ms on the NPU, against 4.16 ms on one processor core and 1.72 ms on four threads, so the NPU sits between them. Real testDone
- Dec 29

Physics on the NPUShortest routes through 100 mazes, five runs: **0 wrong of 3,276,800 points**  against the exact distances. Speed is a loss: 14.8 ms per maze on the NPU, against 0.37 ms for the best ordinary method on one processor core, about 40x slower. Real testDone
- Dec 27

Models on the NPUReading speed on the NPU of one AI PC, one text at a time. At 2,048 characters Ripple takes **6.51 ms**  against 26.27 ms for a transformer of the same width on the same chip, 4.0x faster; at 1,024 characters 4.39 against 5.89 ms, 1.3x faster. At 128 characters the transformer is quicker, 1.53 against 1.76 ms. A trained Ripple gives the same top guess on the NPU as on the processor for 98.1% of 4,800 characters. Real testDone
- Dec 27

Models on the NPUDraft the next characters and check them in the same pass, a published method. On the NPU, Ripple writes a character in **0.89 ms**  against 1.70 ms one at a time. The transformer gets the same help and is level at 0.92 ms. Real testDone
- Dec 27

ModelsCost against text length, one server processor core. Doubling a text from 1,024 to 2,048 characters makes Ripple 1.8x slower and a transformer of the same width 4.9x slower. At 2,048 characters that is 32 against 302 ms, **9.4x faster** . Real testDone
- Dec 27

ModelsGuessing 64 characters ahead in one pass, Wikipedia text, equal training. Doubt left in the first guess: Ripple **3.27 bits** , transformer 3.80, lower is better. By the 64th character both are close to simple letter counting. Real testDone
- Dec 27

ModelsRecall test: eight facts hidden in 256 random letters, ten possible answers. After equal training Ripple gets **33.9 of 100**  right and the transformer 30.0; always giving the most common number in the line gets 29.7. Neither design learned real recall. One run each. Real testDone
- Dec 27

Power gridsThe power-flow models of December 25 moved to an AI PC. The processor and graphics chip repeat the scores: Wire Ripple 2.10 MVA, transformer 2.80. On the NPU this is a loss: Wire Ripple drifts to **6.04 MVA**  while the transformer holds at 2.77. The number format alone does not explain it. Real testDone
- Dec 26

ModelsReading a whole mailbox of 3,386 items on one server processor core: Ripple **25 ms** , full transformer 193 ms, 7.9x faster. Topics named for emails whose text was hidden, mean of four splits: 64.7 against 57.8 of 100. Real testDone
- Dec 25

Power gridsPower flow on PF-Delta, a public 118-bus benchmark, 20 minutes of training per model on one server processor thread. Average unexplained power per substation: Wire Ripple **2.10 MVA** , transformer 2.80, 25% less error. With up to two lines out: 3.79 against 4.73. Real testDone
- Dec 25

ModelsNested brackets, three levels deep, 2,000 unseen puzzles, 10 minutes of training, mean of three runs: Ripple **49.1%** , Lattice 47.0%, transformer 35.1%. A rule that ignores the brackets gets 31.4%. Real testDone
- Dec 25

ModelsTelling scheduling problems apart in research summaries, 360 labelled examples, mean of three runs, guessing is 50%: Ripple **85.1%** , Lattice 79.9%, same-size transformer 74.8%. Real testDone
- Dec 25

ModelsFinding the 13 grid and battery pages among 131 research pages. Right in the first 13, mean of three runs: Lattice **8.0** , Ripple 7.7, same-size transformer 1.0. Simple word counting also finds 8, so there is no gain over it here. Real testDone
- Dec 24

Power gridsGrid congestion on the public 1,576-bus competition grid, 1,080 cases solved together. Skipping lines that cannot overload cuts the time per case from 1.86 to **0.108 ms**  on the same processor, 17x less than the version before it. The proven gap to the best answer shrinks 5.5x. Real testDone
- Dec 24

Power gridsThe full 1,576-bus congestion problem on the chips of one AI PC: NPU **1.43 ms**  per case, processor 1.86 ms, 1.3x faster. The NPU beat the graphics chip at every grid size tested, by 1.5x to 4x. Real testDone
- Dec 24

ModelsMovie reviews judged positive or negative from their first 1,024 characters, 25,000 unseen reviews, same training for every model: Ripple **83.6%** , Lattice 82.6%, transformer 63.9%, guessing 50%. Simple word counting scores 87.3%. Real testDone
- Dec 23

Models on the NPUEnergy for one 1,024-character job, both designs on the NPU: Ripple **52.6 mJ** , a transformer of comparable size 81.1 mJ, about 1.5x less. Real testDone
- Dec 23

Power gridsDispatch on the public competition grids of 617, 1,576 and 2,000 buses, server processor: **432 of 432**  answers certified, 360 of them equal to HiGHS and 72 proven to have no valid answer. Speed is a loss: 1.5x to 5.3x slower than HiGHS from scratch. Real testDone
- Dec 22

SchedulerRecording one scheduling decision, median of 2,000 jobs on the same server processor: **0.15 ms** , down from 4.0 ms in the previous main version. One question through the scheduler takes 1.2 ms with 50,000 lines of history, against 219 ms before. Real testDone
- Dec 21

ModelsLong Range Arena text task, 30 minutes of training each on one processor core: Ripple **78.3%** , Lattice 72.3%, transformer 58.5%. Next-letter prediction on Wikipedia text: Ripple 2.12 bits per letter, transformer 2.20, Lattice 2.54, lower is better. On ListOps nothing beat guessing. Real testDone
- Dec 21

Power gridsPGLib-OPF, the public library of test grids, up to 30,000 buses: certified answers on **57 of 65**  grids, up from 42 in the version before. Against single-thread HiGHS from scratch it is faster on 18 of the 35 grids with 2,000 buses or more and slower on all 22 smaller ones. Real testDone
- Dec 21

SchedulerFour copies of a model on four processor cores: Ripple keeps **85%**  of a straight four-fold gain, up from 24%, and Lattice 90%. Ripple answers 2,553 questions a second, up from 1,602. Real testDone
- Dec 20

SchedulerRecord keeping per NPU job on an AI PC: **about 1 ms** , down from about 31 ms on the same machine the same day. No jobs lost. Real testDone
- Dec 18

SchedulerThe NPU answers one question at a time while the processor checks every 20 as a batch. Over 240 questions and four models, checking adds **1% to 5%**  to the time of the NPU, and the two chips agreed on every answer. Real testDone
- Dec 17

ModelsWikiSQL, a public benchmark, 4,209 held-out questions. Repairing only the one weak part of an answer lifts exact answers to **73.8%**  from 65.7% the day before. That is a team of three Covalent models plus Qwen3 1.7B; the three alone reach 60.0% and Qwen3 1.7B alone 54.2%. Real testDone

## Three Model Families

Covalent's own AI architectures, built for the NPU, measured on held-out benchmarks

Covalent designed three new families of language model for the NPU instead of the standard transformer: **lattice**  (one shared local rule repeated across tiles), **waves**  (ripple and ocean: changes spreading across tiles) and **spanner**  (several levels of reach at once). Each is a few hundred thousand weights. On the task they were built for, all three beat a same-size transformer and beat Qwen3 1.7B, a leading general open model with about 14,000 times more weights.

Held-out benchmark · 3,000 questions, 36 unseen wordings **90.7%**

Best family (waves) · lattice 85.1%, spanner 84.4% · same-size transformer 70.2%

Same chip, same questions · NPU **85.8% vs 16.2%**

Lattice (121k weights, 2.0 ms a question) against Qwen3 1.7B (1.7B weights, 2,073 ms a question)

Public benchmark · WikiSQL dev-B, 4,209 held-out questions **60.0% vs 54.2%**

The three families together (trained on WikiSQL) against Qwen3 1.7B alone (four examples in its prompt), exact match · measured before the fixed-time run

Fair-play notes: every score names its test. Qwen3 1.7B was not trained on these tasks; it was given four worked examples and the allowed values in its prompt. Covalent's models are specialists trained on them (the WikiSQL figures on WikiSQL's training set). One question at a time the CPU is quicker than the NPU (1.4 ms against 2.0 ms).

## Three Model Families: Every Entry

Covalent's own NPU-native language models, newest first

- Dec 16

Tile language model, efficiency race and first public benchmark (real tests). Same weight budget (~130-170k weights): ripple **91.1%** , spanner 85.9%, NCA 85.1%, ocean v2 81.6%, transformer **34.0%**  on the sealed test. Shakespeare: NCA best score **2.226 bpc with 396k**  weights vs transformer 2.243 with 612k (one run each; NCA trains 3x longer). WikiSQL, first public benchmark: ripple **12.0%**  exact on test (oldest published system 48.3%); fault = picking the filter column (reach too short). Dev fix without retraining: **47.2%**  exact with a certify step (execution-guided, like HydraNet+EG). Real testDone
- Dec 16

Tile language model, fair ranking (real test, cloud CPU): 3 seeds per block, scored on a sealed test of 3,000 questions in 36 never-seen wordings. Ripple **90.7%** ; NCA 85.1% with only **121k weights, 4 tiles** ; ocean v2 84.9%; spanner 84.4%; same-size transformer, best of 3 tunings, **70.2%** . Real testDone
- Dec 16

Own tile language model runs on the NPU (real chip run, plugged in): **322 of 324**  operations ran on the NPU, **2.0 ms**  per question at full accuracy (CPU 1.4 ms, so not a speed win). On the same chip and questions, Qwen3 1.7B scored **8 of 40**  at 2,073 ms vs Covalent's **36 of 40**  (specialist vs general model with 4 examples). Round 2 cloud, unseen phrasings: ripple **96.4%** , spanner 94.8%, NCA 94.2%, ocean v2 84.3%; fairly tuned transformer 20.1%. Real testDone
- Dec 16

Covalent's own NPU-tile language model, round 1 (real test, cloud CPU, NPU arithmetic simulated): turns a plain-English question into an exact database query, built only from Covalent's blocks (lattice/NCA, ripple, spanner, Model Ro, ocean). On 40 hand-written questions NCA, spanner and ripple get **39 of 40**  vs **15**  for a same-size transformer and **4**  for the rules engine. NCA uses **121k weights, 4 tiles** . Int8 loses nothing. Weak spot: new phrasings about 50%. Ocean v2 level with ripple in a 300-step test. Real testDone

## Power Grids

Hourly market clearing on published grids, real French demand

- Dec 15

A full year of real French demand, 2019, on three grids: 25,200 grid-hours. **25,194**  match HiGHS, 6 are proven to have no valid answer, 0 disagree. 2.7 / 4.9 / 16.7x faster than HiGHS from scratch; 5.0 / 3.7 / 2.6x slower than HiGHS restarted from the last hour. Real testDone
- Dec 14

Outage screening on 9,241 buses, on battery: **0.082 J**  an hour on the NPU against 0.145 J on a tuned 16-thread processor version, 1.8x less energy. The processor version is 2.2x faster. No true overload missed. Real testDone
- Dec 14

G4: more chip steps vs the CPU check. Ceiling **~2x**  over Covalent's CPU method; today's tile method is far from it. SimDone
- Dec 14

G1: L53 reproduced on the NPU (AC power). **2.3 / 4.6 / 13.8x**  vs cold HiGHS; slower on 2 of 3 grids vs hot HiGHS. Real testDone
- Dec 14

Grid toolkit and demand library: **19 countries** , 2015–2020, ~5,300 weeks. Real testDone
- Dec 10

L58 strict certificate recheck: **all**  PGLib and French headlines stand. Real testDone
- Dec 7

L57a–c unit commitment (plant on/off): cost ties HiGHS MIP; search not reproducible. **Parked** . Real testSet aside
- Dec 7

L54 energy on real French demand: **5.6 / 7.6 / 19.7x**  less than HiGHS cold-started each hour. Real testDone
- Dec 7

L53 real French demand 2019, 504 hours per grid: **4.0 / 6.9 / 18.4x**  faster vs cold HiGHS. 2 infeasible hours proven. Real testDone
- Dec 7

L52 cold single run from launch: **1.75 / 2.46 / 7.9x**  faster than HiGHS solving each run from scratch. Real testDone
- Dec 7

L49 9,241-bus energy on battery: **0.48 J vs 7.0 J**  per exact answer (14.7x less, vs cold HiGHS). Real testDone
- Dec 6–7

L42–L51 tuning the 9,241-bus grid: **4.5x → 10.6x**  vs HiGHS 8 workers. Real testDone
- Dec 6

L41 energy on battery, PGLib costs: **3.0x / 3.7x less energy** , 2.3x / 2.9x faster vs HiGHS 8 workers. Real testDone
- Dec 6

L39–L40 first real-cost grid wins: **2.7x**  (1,354) and **3.0x**  (2,869) vs HiGHS 8 cores. Real testDone
- Dec 6

L35–L38 real PEGASE grids exact on the chip; first slower, then **1.27x**  vs parallel HiGHS. Real testDone
- Dec 6

L33–L34 big synthetic DC market proven exact: **1.6–3.5x**  vs HiGHS. Real test · synthetic dataDone
- Dec 6

Coupled electricity-market lattice on tiles: **18.5x less energy** , 8.7x faster than HiGHS on synthetic 16x16 markets (approximate prices, 99.9% within $0.50). Real test · synthetic dataDone

## Recheck

The Dec 14 audit of the grid and battery results

- Dec 14

R7 battery energy, NPU on battery, all four setups in one session. Chip pipeline draws the least power (**19–22 W** ) but hot HiGHS uses less total energy. Real testDone
- Dec 14

R6 AI PC CPU confirmation: Covalent's CPU finish **0.14 / 0.83 / 0.86 s**  = tie / 2.5x / 3.1x faster than hot HiGHS, exact. Real testDone
- Dec 14

R4 battery race: a batched CPU baseline reaches **4.88M/s**  vs NPU 4.25M/s, so the speed lead is near parity. Real testDone
- Dec 14

R2 fairness finding: earlier baseline rebuilt HiGHS cold every hour. Hot-started HiGHS is **10–51x**  faster. Real testDone
- Dec 14

R1 exactness stands: **1,512**  French hours match an independent model to 8+ digits. Real testDone

## Battery Scheduling

Charge and discharge plans across price scenarios

- Dec 14

Energy per schedule against the best batched processor code: NPU **2.85 µJ** , processor 7.05 µJ, 2.5x less energy. The processor is 1.4x faster. Real testDone
- Dec 14

R4: against a batched CPU baseline the NPU speed lead is **~parity**  (4.25 vs 4.88M/s). Real testDone
- Dec 6

L12 real CAISO prices, 7,630 days: NPU **2.81M/s**  vs numba 0.98M/s (2.9x), all exact. Real testDone
- Dec 5

Battery race: **10,000 schedules in 2.35 ms**  on 32 tiles (4.25M/s), exact; 21x faster than NumPy. Real test · synthetic dataDone

## Early Tests

December 5: what the NPU is good at

- Dec 5

Maze race: learned 9K-parameter rule solved **100/100**  unseen mazes, but classical CPU search still uses about 6x less energy than the learned rule, after fixes. Real testDone
- Dec 5

Test 7: NPU+GPU scheduled 71% faster but **73% more energy**  than NPU alone. A pure scheduler looks thin. Real testDone
- Dec 5

Test 6 tile scaling: **430 GOPS → 14.8 TOPS**  from 1 to 32 tiles, near linear. Real testDone
- Dec 5

Test 3 energy: NPU **0.39x**  the GPU's joules per correct answer (74 vs 192 J). Real testDone
- Dec 5

Test 2: GPU wins short prompts (<1–2K tokens), NPU wins long ones (>2–4K). CPU never wins. Real testDone
- Dec 5

Test 1: small LLM on the NPU **1.7x**  faster than CPU, CPU only 11% busy. Real testDone

[See the Results](https://covalentnpu.com/results) [Labels and Limits](https://covalentnpu.com/labels)
