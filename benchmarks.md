# The right model depends on the task.

> Every Covalent model's score by task, for accuracy and for speed, next to a transformer of similar size and a simple yardstick. Each score stands next to its yardstick.

Source: https://covalentnpu.com/benchmarks  
Publisher: Covalent (covalentnpu.com)

Benchmarks

Sometimes speed matters most, and sometimes accuracy. Every score is listed next to its yardstick.

Higher is better

## Accuracy

Percent right. The best score in each row is in blue, whoever holds it.

| Task | Ripple | Lattice | Ocean | Spanner | Transformer | Simple yardstick |
|---|---|---|---|---|---|---|
| Questions into database queries3,000 new questions, % exactly right. Average of three runs; the transformer is its best of three settings, one run each. | 90.7 | 85.1 | 84.9 | 84.4 | 70.2 | – |
| The same, at equal sizeEvery model held to about 120,000 to 170,000 weights. % exactly right. | 91.1 | 85.1 | 81.6 | 85.9 | 34.0 | – |
| The same, larger modelsOne run each, 0.4 to 2.3 million weights. % exactly right. | 91.7 | 86.3 | 86.1 | 87.6 | 83.1 | – |
| Public query test, WikiSQL4,209 development questions kept out of tuning, % exactly right. Our models trained on this test's practice questions; the general model did not. | 47.4 | – | – | – | – | 54.2general model, 1.7 billion weights |
| Movie reviews, liked or not25,000 reviews cut to 1,024 characters, % right. Average of three runs. | 83.6 | 82.6 | – | – | 63.9 | 87.3word counting |
| Research summaries, nine topics% right. Average of three runs. | 77.8 | 74.0 | – | – | 42.4 | 81.5word counting |
| Nested brackets, three deep% right after ten minutes of training each, three runs. | 49.1 | 47.0 | – | – | 35.1 | 31.4ignoring the brackets |
| Nested lists, ListOps% right after 30 minutes of training each. Nobody learned it, and the transformer lost some training time to padding. | 17.7 | 16.3 | – | – | 16.8 | 35.6copying the first symbol's rule |
| Recalling one fact in 256 characters4,000 lines, % right, one run. With a third of the practice the transformer led, 29.5 to 24.5. Nobody learned true recall. | 33.9 | – | – | – | 30.0 | 29.7the most common number |

Lower is better

## Error

The same models on tests where a small number wins.

| Task | Ripple | Lattice | Ocean | Spanner | Transformer | Simple yardstick |
|---|---|---|---|---|---|---|
| Next letter, WikipediaBits per letter after 30 minutes of training each, one run. | 2.12 | 2.54 | – | – | 2.20 | 2.39the xz file compressor |
| Next letter, ShakespeareBits per letter, one run each, 0.4 to 0.6 million weights. | 2.26 | 2.23 | 2.30 | – | 2.24 | – |
| Power flow on a 118-point gridError per grid point, per unit, average of two runs. Every model starts from the straight-line answer and improves it. Standard grid software is far more exact. | 0.024 | 0.029 | 0.028 | 0.025 | 0.028 | 0.033the straight-line answer itself |
| Speed at the edge of a galaxy147 galaxies, each one unseen, typical miss in %. Average of four trainings, which helps a model and not the constant. With a single training: 9.0, 9.0 and 10.7, against 9.9. No lead is certain. Ran on a processor in the cloud. | 8.33 | 8.84 | 9.19 | – | – | 9.88one constant, the known formula |

Milliseconds per text, lower is better

## Reading speed

One text at a time on one AI PC, December 27, 2026. On the NPU, the transformer is quicker on short text and Ripple is quicker on long text.

| Text and chip | Ripple | Lattice | Transformer |
|---|---|---|---|
| 128 characters, NPUTrained models, one pass. | 1.76 | 4.11 | 1.53 |
| 256 characters, NPUUntrained models of the same shape. | 2.63 | – | 1.66 |
| 1,024 characters, NPUUntrained models of the same shape. | 4.39 | – | 5.89 |
| 2,048 characters, NPUUntrained models of the same shape. | 6.51 | – | 26.27 |
| 128 characters, graphics chipRipple and Lattice needed slower, safe settings here. | 3.20 | 10.53 | 0.90 |
| 2,048 characters, graphics chipUntrained models of the same shape. | 7.13 | – | 52.03 |
| 128 characters, processorOne core. | 2.11 | 6.27 | 2.80 |
| 2,048 characters, processorOne core, timed twice. | 17.6 to 25.9 | – | 118 to 158 |

Covalent against its baseline

## Solving speed and energy

Grid, battery and network software. This is separate from the AI models.

| Task | Speed | Energy | Answers | Measured against |
|---|---|---|---|---|
| Pricing a 9,241-point grid504 hours of French demand, on the NPU, on battery, December 14. | 14.4x faster | 24x less | Every hour certified exact | HiGHS, each hour from scratch |
| The same, against a warm startNPU route. The software-only route below is quicker. | 2.8x slower | 1.7x more | Every hour certified exact | HiGHS, reusing the last hour |
| The same, on a processorCovalent's software without the NPU. | 3.1x faster | 3.3x less | Every hour certified exact | HiGHS, reusing the last hour |
| One hour on 65 public gridsIn the cloud, one processor thread. | Of those solved: faster on 18 of 35 large grids, slower on all 22 small ones | Not measured | 57 of 65 grids solved exactly | HiGHS, from scratch |
| Battery schedules10,000 plans at once, on the NPU. | 0.7x the speed | 2.5x less | Same answers | The best batched processor code |
| Outage screening9,241-point grid, on the NPU. | 2.2x slower | 1.8x less | Unsure cases are checked again | The tuned processor code |
| Shortest path between peopleA network of contacts, on the NPU. | 19x slower | Not measured | Not exact | Dijkstra's method |

Which model for which job

## Example use cases

The first pick for each job, from the scores above.

| Job | What matters | First pick | Why |
|---|---|---|---|
| Asking a database in plain English | Accuracy | Ripple | 90.7% exactly right, against 70.2% for a transformer of similar size. |
| Harder questions, where a wrong answer costs money | Accuracy | The team of models | 60.0% exact on WikiSQL, against 47.4% for Ripple alone and 54.2% for a general model. |
| Reading long documents quickly | Speed | Ripple on the NPU | 2,048 characters in 6.51 ms, against 26.27 ms for a transformer on the same NPU. |
| Reading short messages | Speed | A transformer | 128 characters in 1.53 ms, against 1.76 ms for Ripple on the same NPU. |
| Fitting on a small device | Size | Lattice | 82.6% on movie reviews with 100,000 weights. The transformer had 695,000 and scored 63.9%. |
| Sorting text by topic | Accuracy | Word counting | 81.5% on nine research topics, against 77.8% for Ripple. |
| Pricing a large grid, hour after hour | Speed and exactness | Covalent's grid solver on a processor | 504 hours in 0.86 s, against 2.70 s for HiGHS reusing the last hour. |
| Pricing one small grid, once | Speed | HiGHS | It was faster on all 22 public grids under 2,000 points. |
| Battery schedules on battery power | Energy | Lattice cells on the NPU | 2.5x less energy than the best processor code, at 0.7x its speed. |
| Screening every line outage | Energy or speed | The NPU for energy, the processor for speed | 0.082 J an hour on the NPU against 0.145 J. The processor is 2.2x faster. |

Reading the scores

## What these numbers do and do not say

Where they ran

Questions, reviews, summaries, brackets, lists, recall, Wikipedia, power flow and galaxy speeds were scored on processors in the cloud. WikiSQL and Shakespeare ran on the AI PC. Speed was timed on the AI PC.

The transformer

A standard design of similar size, trained from scratch for these tests. Large commercial models are far stronger than all of these.

Same answers on the NPU

On 120 questions, Ripple, Lattice and Ocean gave the same answers on the NPU as on a processor. Spanner gave a different answer on 10. After a fix on December 30 it gives the same answer as the processor on all 120, and on 498 of 500 in a wider set. Now and then a score is still left over from the question before, in 4 of 3,600 runs with the fixed Spanner. No answer changed, and the cause is open. On 147 galaxies, Ripple's rule misses by 8.12% on the NPU and 8.52% on the processor; the gap is rounding, and the NPU is 4 to 5.5 times slower there.

Energy for reading

Reading 1,024 characters on the NPU took 52.6 mJ for Ripple and 81.1 mJ for the transformer, 1.5x less. December 23, untrained models, chip energy only.

Fairness of the timing

At 256 characters and above, Ripple went first in each pair, right after a short pause. That may have slowed Ripple's short-text times. It has not been retimed.

Gaps

A dash means the test has not been run on that model. It is not a zero.

[See all results](https://covalentnpu.com/results) [Read the research](https://covalentnpu.com/research) [What the labels mean](https://covalentnpu.com/labels)
