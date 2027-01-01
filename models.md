# Our own AI designs beat a transformer on some jobs, by a lot.

> Covalent writes its own AI model designs. On four jobs they score far higher than a transformer of similar size, and on long text Ripple reads 4.0x faster on the same NPU. Every score, with its baseline, and the models at work.

Source: https://covalentnpu.com/models  
Publisher: Covalent (covalentnpu.com)

Models

Most AI today is built on one design, the transformer. We write different ones from scratch. Here are the jobs where they win, and the models at work.

91.1 against 34.0

**Right answers, same size.**  Percent of 3,000 new questions turned into an exact database query. Ripple against a transformer, both under 170,000 weights.

77.8 against 42.4

**Sorting research.**  Percent of research summaries put in the right one of nine topics, after the same training.

4.0x faster than a transformer

**Long text on the same NPU.**  Ripple reads 2,048 characters in 6.51 ms. A transformer takes 26.27 ms.

12x fewer weights than a transformer

**Small enough for a device.**  Ripple passes 80% on the questions with 129,000 weights. A transformer needs about 1.6 million.

Accuracy

## More right answers

- **57 points ahead**  on database questions when both models are the same size.
- **35 points ahead**  on research summaries, after the same training.
- **Plain word counting**  still beats every model here on the two text-sorting jobs. It is marked on the chart.

Percent right, higher is better. Transformer: a standard design of similar size, trained from scratch for the same test. All of these were scored on processors in the cloud.

Size

## More from every weight

- **91.1% with 129,000 weights.**  The transformer is at 34.0% with 168,000.
- **Lattice reaches 85.1%**  with 121,000 weights. The largest transformer, 2.2 million, reaches 83.1%.
- **The gap narrows with size.**  The transformer is still climbing at the right edge.

3,000 new questions, percent exactly right, against the number of weights a model learns. One training run per point, except Ripple at 454,000 and Lattice at 121,000, which are averages of three.

Speed

## Long text, four times faster

- **Every pair.**  A transformer compares each character with every other. Twice the text is four times the work.
- **A few links each.**  In Ripple each character talks to a few others, for a fixed number of steps. Twice the text is twice the work.
- **Short text goes to the transformer:**  1.53 ms against 1.76 ms at 128 characters.

Milliseconds to read one text on the same NPU, December 27, 2026, lower is better. The lines only join two timed lengths. The 256-character timing is on the [benchmarks page](https://covalentnpu.com/benchmarks) , with a note on its fairness. The links are drawn for 24 characters. The Ripple links are simplified. Both models had the same shape and were untrained, because training does not change the speed.

Side by side

## Sixty questions, two models

- **59 of 60 right**  for Ripple, **46 of 60**  for a transformer of similar size.
- **Not picked by hand:**  the first 60 questions of an earlier test that name no company or college.
- **The harder test**  has 3,000 questions: 90.7% against 70.2%.

Recorded answers of both trained models. 454,000 weights for Ripple, 599,000 for the transformer. Right means every part of the query is right.

Ripple

## The spread of one letter through a sentence

- **Hide a letter**  and see how strongly every other letter feels it.
- **Nearby letters feel it most,**  and the whole sentence feels a little.
- **90.7% exactly right**  on 3,000 new questions, against 70.2% for the transformer.

Brightness is recorded from the trained model after it has read the sentence twice, with the letter and without, then averaged over eight letters or more. The scale is logarithmic, from 0.1% to 100%. The motion of the rings and the blending between averages are drawn.

Lattice

## The settling of distance through a maze

- **One rule:**  every square asks its neighbors how far they are, takes the smallest answer and adds one step.
- **Draw walls**  and the answer settles again.
- **0 wrong of 3,276,800**  distances in 100 mazes on the NPU, against the exact shortest path.

The rule runs live in your browser, with steps in four directions. The mazes on the NPU also allowed diagonal steps. The language model of the same name passes information between neighbors in the same spirit.

Ocean

## The meeting of many waves

- **Tap the water.**  Every drop sends out a ring, and the rings add up.
- **The idea behind Ocean:**  the meaning is in the pattern the waves make together.
- **84.9% exactly right**  on 3,000 new questions, against 70.2% for the transformer.

The wave equation, worked out live in your browser. It shows the idea and is not a recording of the model.

Spanner

### Local stops and a few long shortcuts

Words at opposite ends of a question reach each other quickly. It gets **84.4%**  of the 3,000 questions exactly right, against 70.2% for the transformer.

Newer design

### Small models that share what they know

Four small models, each holding facts the others cannot see. Sharing, they get **79.5 of 100**  right. One alone gets 44.6. One larger model that sees every fact gets 86.9. A made-up puzzle, average of three runs.

Newer design

### Another way to follow nesting

On nested brackets it gets **46.7%**  right, against 34.7% for a transformer. Ripple is still ahead of it, at 49.8% in the same race.

Reading the scores

## What these numbers do and do not say

Where a transformer is ahead

Short text. At 128 characters it takes 1.53 ms on the NPU and Ripple 1.76 ms. On next-letter guessing in Shakespeare it is level with us: 2.24 bits against 2.23 for Lattice and 2.26 for Ripple.

Which transformer

A standard design of similar size, trained from scratch for each test. Large commercial models are far stronger than every model on this page.

Where they ran

Accuracy was scored on processors in the cloud. Speed was timed on the NPU of one AI PC. On 120 questions, Ripple, Lattice, Ocean and Spanner gave the same answers on the NPU as on a processor. Spanner did so only after a fix on December 30, 2026; before it, 110 of 120 matched.

Twelve times fewer weights

Ripple's smallest version, 129,000 weights, is already past 80%. The transformer's 1.6 million is read off between two sizes we trained.

[See every benchmark](https://covalentnpu.com/benchmarks) [Read the research](https://covalentnpu.com/research) [For investors](https://covalentnpu.com/investors)
