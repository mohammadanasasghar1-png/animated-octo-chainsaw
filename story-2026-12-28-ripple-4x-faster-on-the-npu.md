# On the NPU, Covalent's Ripple reads 2,048 characters 4.0x faster than a transformer

> Yesterday's article showed Ripple pulling ahead of a transformer on a server processor as texts get longer. The same holds on the NPU of an AI PC: 1.3 times faster at 1,024 characters and 4.0 times at 2,048.

Source: https://covalentnpu.com/story-2026-12-28-ripple-4x-faster-on-the-npu  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines)  › Monday, December 28, 2026 › Real test · NPU

Real test · NPU

**Covalent**  · 6:00 PM ET, Monday, December 28, 2026 (New York) · 5 min read

## Abstract

AI PCs carry three chips that can run a model, an ordinary processor, a graphics chip and an NPU built for AI, and a design that is fast on one is not always fast on another. The transformer, the design behind most of today's AI, compares every character of a text with every other, so its work grows with the square of the text's length, n²; Covalent's Ripple passes information only between nearby characters, so its work grows with n. Covalent presents a test of whether that advantage survives on the NPU itself. On one AI PC, Ripple read 2,048 characters in 6.51 milliseconds on the NPU against 26.27 for a transformer of the same width on the same chip, 4.0 times faster, and 1,024 characters in 4.39 against 5.89. The lead at 2,048 characters also held on the PC's processor (6.1 to 6.7 times) and its graphics chip (7.3 times). On a 128-character text the transformer was slightly quicker on the NPU, 1.53 milliseconds against 1.76. A trained Ripple kept its accuracy on the NPU: its top guess matched the processor's on 98.1% of 4,800 characters. The longer the text, the more the design matters, on every chip tested.

**Earlier in the Model architecture design series**
- [Dec 27: Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer](https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step)
- [Dec 26: Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph)
- [Dec 24: Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs)

Covalent's Ripple read a 2,048-character text in 6.51 milliseconds on the NPU of an AI PC. A transformer of the same width, on the same NPU, took 26.27. That is 4.0 times faster, on the chip that AI PCs carry for exactly this kind of work. Yesterday's article measured the same effect on a server processor; this one moves the race onto the PC's own chips.

## The race on the NPU

| Time to read one text on the NPU | Ripple (Covalent) | Transformer | Ripple's lead |
|---|---|---|---|
| 128 characters | 1.76 ms | 1.53 ms | behind |
| 1,024 characters | 4.39 ms | 5.89 ms | 1.3 times |
| 2,048 characters | 6.51 ms | 26.27 ms | 4.0 times |

Doubling the text from 1,024 to 2,048 characters raised the transformer's time 4.5 times and Ripple's 1.5 times. Work that grows with n² predicts 4 times, and work that grows with n predicts 2. Ripple's rise is smaller than 2 because part of its time on the NPU does not depend on the text's length.

That fixed part also explains the short text. A 128-character job took either design about 1.5 to 1.8 milliseconds, and much of that appears to be the cost of handing any job to the chip. That leaves little for a better design to save, and the transformer finished 1.15 times quicker.

## The same race on all three chips

| 2,048 characters, one AI PC | Ripple (Covalent) | Transformer | Ripple's lead |
|---|---|---|---|
| NPU | 6.51 ms | 26.27 ms | 4.0 times |
| Graphics chip | 7.13 ms | 52.03 ms | 7.3 times |
| Processor, one core | 17.6 to 25.9 ms | 118 to 158 ms | 6.1 to 6.7 times |

Ripple was ahead on every chip, and the NPU gave the shortest time of all six pairs. The lead on the NPU is the smallest of the three because the NPU helps the transformer more: against the PC's processor it made the transformer 4.5 to 6.0 times faster and Ripple 2.7 to 4.0 times. The processor was timed twice and its own times moved between runs, so it is shown as a range; Ripple's lead there barely changed.

## Does the NPU give the same answers?

Speed on a new chip is worth little if the answers change. The NPU works with 16-bit numbers, which are less exact than the processor's. A Ripple trained on Wikipedia text gave the same top guess on the NPU as on the processor for 98.1% of 4,800 test characters, and its score did not move: 2.801 bits of doubt per character against 2.800. The transformer, given the same training, scored 3.470 on the NPU. Lower is better, and knowing only how common each character is gives 5.05.

## Writing: guess, then check

Yesterday's article promised a second test: a model drafts the next characters, then checks that draft and writes the next one in the same pass, keeping the part it agrees with. The method is published research ([Blockwise Parallel Decoding](https://arxiv.org/abs/1811.03115) , 2018) and works for any design.

| Time per character written | Guess, then check | One at a time | Characters kept per pass |
|---|---|---|---|
| Ripple, on the NPU | 0.89 ms | 1.70 ms | 1.93 |
| Transformer, on the NPU | 0.92 ms | 1.52 ms | 1.67 |
| Ripple, on the processor | 1.04 ms | 2.10 ms | 2.05 |
| Transformer, on the processor | 1.66 ms | 2.78 ms | 1.68 |

Checking nearly halved Ripple's time per character on the NPU. Against the transformer the NPU result is level: 0.89 and 0.92 milliseconds are too close to call from one run. Ripple keeps more of its draft, because its guesses are sharper, and that makes up for a slower pass on these short texts. On the PC's processor Ripple wrote 1.6 times faster. The quickest writing of all was the transformer on the graphics chip, at 0.49 milliseconds a character.

## In plain words

A text of 2,048 characters is about 350 words. In one second on the NPU, at these speeds, Ripple would read about 150 such texts and the transformer about 38. For a text message there is almost nothing between them. The advantage belongs to longer reading: emails, reports, documents.

## An everyday picture

Think of a timed reading test such as the GRE. Both candidates get the same passages and the same clock. On a two-line question they finish together, because most of the time goes on turning the page. On a long passage, one candidate goes back to compare every sentence with every other sentence, while the other reads through and checks each line against its neighbors. By the time the first has finished one passage, the second has finished four. The score still depends on right answers, but only for the passages you reach.

## How this compares with the December 23 test

Ripple's lead over the transformer on the NPU at 1,024 characters was 1.34 times in both tests. One other figure did not repeat. The [December 23 article](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy)  reported a lead of 3.7 times with each design on its own fastest chip, based on Ripple taking 1.75 milliseconds on the graphics chip. This time it took 4.22, which gives 1.4 times. The two tests paused differently between jobs and fed the text to the model differently, and the cause has not been established. The results in this article compare both designs on the same chip and do not rest on that figure.

## How fair was it

Both designs had the same width and read the same text, one at a time, on the same PC on the evening of December 27. In the 1,024 and 2,048-character race they took turns, with a short pause before each Ripple pass but none before the transformer's, which if anything counts against Ripple. The 128-character passes and the writing test ran back to back. The NPU was reached through its standard software, with nothing tuned for either design.

Footnote: an NPU result from one AI PC, one run per chip, with the processor timed twice. The 1,024 and 2,048-character times use untrained models; the 128-character times, the accuracy check and the writing test use small models trained on the same Wikipedia passages, one training run each. Energy was not measured in this run.

**Next in the Model architecture design series**

Every chip timed again in one sitting, each design on its own, to settle how the chips compare with one another.

### Key numbers

2,048 characters on the NPU, Ripple / transformer

6.51 / 26.27 ms

1,024 characters on the NPU

4.39 / 5.89 ms

128 characters on the NPU

1.76 / 1.53 ms

Lead at 2,048 on the graphics chip

7.3 times

Lead at 2,048 on the processor

6.1 to 6.7 times

Same top guess on NPU and processor

98.1%

### Words used here

NPU

The low-power AI chip built into recent PCs.

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Ripple

A Covalent design that passes information between neighbors instead of comparing everything with everything.

n and n²

n is the length of the text. Work that grows like n doubles when the text doubles; work that grows like n² quadruples.

Pass

One run of the model over the text.

Bit

One yes-or-no question. Fewer bits of doubt means a sharper guess.

Millisecond

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines) All of Monday, December 28, 2026
