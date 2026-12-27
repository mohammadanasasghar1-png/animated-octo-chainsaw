# Covalent's Ripple drafts 64 characters in one step, guessing the next few better than a transformer

> Covalent's Ripple wrote a 64-character draft of Wikipedia text in a single pass, 54 times quicker than writing it one character at a time, and its guesses for the nearest characters were sharper than those of a same-size transformer trained on the same text.

Source: https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Sunday, December 27, 2026 › Real test · drafting in one step

Real test · drafting in one step

**Covalent**  · 3:40 PM ET, Sunday, December 27, 2026 (New York) · 6 min read

## Abstract

AI models that write text produce one piece at a time, and each piece costs a full pass through the model. In a transformer each pass compares every character with every other, so its work grows with the square of the text's length, n²; Ripple, Covalent's design that passes information between neighbors, does work that grows in step with the length, n. Covalent tested a second saving on top: drafting several characters in one pass. Ripple, Covalent's Lattice design and a transformer of the same width read 128 characters of the enwik8 Wikipedia benchmark and drafted the next 1, 16 or 64, after training on the same 64,000 passages. Drafting 64 characters in one pass took Ripple 2.4 milliseconds on one server processor core, against 129 for 64 single-character passes, 54 times quicker; the transformer gained as much. Ripple's edge was in the guesses: 3.27 bits of doubt on the first drafted character against 3.80 for the transformer, and 2.33 against 2.48 when writing one character at a time. Measured on texts up to 2,048 characters, Ripple's speed lead grew from 3.6 to 9.4 times as the text doubled.

**Earlier in the Model architecture design series**
- [Dec 26: Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph.html)
- [Dec 24: Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)
- [Dec 23: Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

Covalent's Ripple can write the next 64 characters of a text, about one short sentence, in a single pass instead of 64. On one server processor core that took 2.4 milliseconds, against 129 milliseconds for writing the same 64 characters one at a time. Its guesses were also sharper than a same-size transformer's on the characters closest to the text it had read: 3.27 bits of doubt on the first drafted character, against 3.80.

## Why the cost of a transformer climbs so fast

A model that writes text, such as the ones behind today's chat assistants, adds one piece at a time, and each piece costs a full pass through the model. How much each pass costs depends on the design. Call the length of the text n. A transformer, the design introduced in the 2017 paper "Attention Is All You Need", lets every character look at every other character: n characters, each with n partners, so n × n, or n², comparisons in every layer. Ripple lets each character exchange information only with a few neighbors at each step, and takes a fixed number of steps, so its work is n times a constant. Double the text and a transformer does four times the work; Ripple does twice.

Writing works the same way. A transformer that keeps its earlier work still compares each new character with every character before it, so the cost of each new character grows with n, and a whole answer costs about n². Ripple only consults the neighbors within its reach, so the cost of each new character stays the same however long the text gets.

| Time to read one text, one server processor core | Ripple (Covalent) | Transformer | Ripple's lead |
|---|---|---|---|
| 112 characters | 3.0 ms | 2.6 ms | transformer 1.2 times quicker |
| 256 characters | 5.8 ms | 7.2 ms | 1.2 times |
| 512 characters | 10 ms | 21 ms | 2.1 times |
| 1,024 characters | 17.4 ms | 62.1 ms | 3.6 times |
| 2,048 characters | 32 ms | 302 ms | 9.4 times |

From 1,024 to 2,048 characters, Ripple's time rose 1.8 times and the transformer's 4.9 times, close to the 2 and 4 that n and n² predict. On a very short text the transformer is still quicker, because its fixed costs are lower; n² starts to bite as the text grows.

## What n against n² means

Longer texts become affordable. How much text a model can take in at once, its context window, is one of the main races in AI. For a transformer each doubling of the window costs about four times as much work; for Ripple, about twice. The lead measured here grew from 3.6 times at 1,024 characters to 9.4 times at 2,048, and an earlier article in this series measured 35 times on a mailbox of 27,088 items.

Less memory. To compare every pair, a transformer fills a table with one score per pair of characters: for 2,048 characters that is about 4.2 million scores for each of its attention heads. Ripple needs no such table; its memory grows only in step with the text. On small chips, such as the NPU in an AI PC, memory is often the tighter limit.

Less energy. Work done is energy spent: on a 1,024-character job on the NPU of an AI PC, Ripple used about 1.5 times less energy than the transformer, as an earlier article in this series reported.

Two separate savings. n keeps each pass cheap; drafting, below, cuts how many passes are needed.

The trade. In one layer a transformer lets any character see any other. Ripple's reach widens step by step, so linking two characters far apart takes more steps. That is the price of n.

## Drafting in one step

Each design read 128 characters of Wikipedia text and gave 1, 16 or 64 separate answers in the same pass, each guessing one more character ahead. The method itself is not Covalent's: other researchers have published it for large language models ([Better & Faster Large Language Models via Multi-token Prediction](https://arxiv.org/abs/2404.19737) , 2024). It speeds up any design, and here it did so for all three by a similar amount.

| Time to write 64 characters, one text at a time | One pass of 64 characters | 64 passes of one character | Quicker by |
|---|---|---|---|
| Ripple (Covalent) | 2.4 ms | 128.7 ms | 54 times |
| Transformer | 2.7 ms | 150.4 ms | 56 times |
| Lattice (Covalent) | 6.8 ms | 406.9 ms | 60 times |

In this test's versions, which only look back at what came before, Ripple's single pass was also a little quicker than the transformer's: 2.4 against 2.7 milliseconds on 128 characters.

## Where Ripple pulls ahead: the guesses

Speed only pays if the draft is right. The score here is bits per character: how many yes-or-no questions it would still take, on average, to pin down the right character once the model has given its guess. Lower is better. Knowing only how common each character is in English Wikipedia text gives 5.05 bits.

| Doubt in a 64-character draft, bits per character | Ripple | Lattice | Transformer |
|---|---|---|---|
| 1st character ahead | 3.27 | 3.34 | 3.80 |
| 2nd | 4.07 | 4.11 | 4.37 |
| 4th | 4.58 | 4.62 | 4.68 |
| 8th | 4.76 | 4.79 | 4.79 |
| 16th | 4.84 | 4.87 | 4.84 |
| 32nd | 4.88 | 4.91 | 4.88 |
| 64th | 4.91 | 4.94 | 4.91 |

Both Covalent designs were sharper than the transformer on the nearest characters. From the 16th character on, Ripple and the transformer were level, and every design was close to the 5.05 of character frequencies. No model can write the 40th character well without knowing the 39 before it.

| Average doubt, bits per character | Writing 1 at a time | Drafting 16 | Drafting 64 |
|---|---|---|---|
| Ripple (Covalent) | 2.33 | 4.42 | 4.82 |
| Lattice (Covalent) | 2.48 | 4.50 | 4.85 |
| Transformer | 2.48 | 4.55 | 4.83 |

## In plain words

Make a text twice as long and a transformer does four times the work, while Ripple does twice. Make it ten times as long and the transformer does a hundred times the work, Ripple ten.

Turn bits into choices. Writing one character at a time, Ripple narrows the next character down to about 5 equally likely options and the transformer to about 5.6. Drafting 64 at once, Ripple's first character is down to about 10 options and the transformer's to about 14. By the 64th character both face about 30, close to the 33 left when all anyone knows is how common each character is.

## An everyday picture

A transformer reads like a room where everyone shakes hands with everyone: 10 people make 45 handshakes, 20 people make 190. Ripple reads like a phone tree, where each person calls a couple of neighbors and the news spreads in rounds: twice the people, twice the calls.

Think of finishing a friend's sentence. You can usually call the next word, perhaps the one after. Ask for the tenth word and you are guessing. Writing one character at a time is like a typist who rereads the whole page before every keystroke; drafting is like dictating the whole line at once. Ripple is the friend whose first few guesses are right more often. On a timed test, answering a whole line of questions in one go only pays if enough of those answers are right.

## How fair was it

Every design had the same width, the same 64,000 training passages in the same order and the same learning-rate schedule, with one training run each. Scores come from the first million characters of the benchmark's test part, which no design saw in training. Speed was timed on one server processor core with untrained designs, one text at a time. Neither design reused work from its previous pass; a transformer normally does, so its 64-pass time here is an upper bound.

Footnote: a software-layer result on one server processor core; no NPU result is claimed for drafting. Drafting scores come from one training run per design; speed was timed with untrained models, one text at a time. The times by text length were measured on Dec 23 with the same designs. The one-pass drafting method comes from published research and speeds up any design; the comparison of guesses is the Covalent result.

**Next in the Model architecture design series**

Guess, then check: a fast pass drafts the next characters and a careful one-character model keeps the part it agrees with, measured in characters written per pass and time per character.

### Key numbers

Speed lead at 1,024 / 2,048 characters

3.6 / 9.4 times

Work when the text doubles, Ripple / transformer

2 / 4 times

First drafted character, Ripple / transformer

3.27 / 3.80 bits

One at a time, Ripple / transformer

2.33 / 2.48 bits

64 characters, one pass / 64 passes (Ripple)

2.4 / 128.7 ms

Character frequencies alone

5.05 bits

Test text

first 1,000,000 characters of enwik8's test part

### Words used here

n and n²

n is the length of the text. Work that grows like n doubles when the text doubles; work that grows like n² quadruples.

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Ripple

A Covalent design that passes information between neighbors instead of comparing everything with everything.

Bit

One yes-or-no question. Fewer bits of doubt means a sharper guess.

Draft

Several characters written in one pass, before anything checks them.

enwik8

A standard benchmark: the first 100 million characters of an English Wikipedia dump.

Millisecond

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Sunday, December 27, 2026
