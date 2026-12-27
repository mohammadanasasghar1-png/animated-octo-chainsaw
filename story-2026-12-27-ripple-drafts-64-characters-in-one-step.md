# Covalent's Ripple scales with n, not n², reading 2,048 characters 9.4x faster than a transformer

> A transformer's work grows with the square of a text's length; Covalent's Ripple's grows in step with it. That put Ripple 9.4 times ahead of a same-size transformer on 2,048 characters, and on top of that saving Ripple drafted 64 characters in one pass, with sharper first guesses.

Source: https://covalentnpu.com/story-2026-12-27-ripple-drafts-64-characters-in-one-step.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Sunday, December 27, 2026 › Real test · n against n²

Real test · n against n²

**Covalent**  · 3:40 PM ET, Sunday, December 27, 2026 (New York) · 6 min read

## Abstract

AI models that read and write text pay for every character they handle, and how that cost grows with length decides how much text they can afford. In a transformer, the design behind most of today's AI, every character is compared with every other, so the work grows with the square of the text's length, n²: twice the text, four times the work. Covalent presents Ripple, a design in which each character exchanges information only with nearby characters for a fixed number of steps, so its work grows with n. On one server processor core, Ripple read 1,024 characters in 17.4 milliseconds against 62.1 for a transformer of the same width, and 2,048 characters in 32 against 302; doubling the text raised Ripple's time 1.8 times and the transformer's 4.9 times, close to the 2 and 4 that n and n² predict. Covalent then tested a second, separate saving: drafting several characters in one pass, a published method. After the same training on 64,000 passages of the enwik8 Wikipedia benchmark, Ripple drafted 64 characters in one 2.4-millisecond pass instead of 64 passes taking 129, and its guess for the first drafted character carried 3.27 bits of doubt against 3.80 for the transformer.

**Earlier in the Model architecture design series**
- [Dec 26: Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately](https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph.html)
- [Dec 24: Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)
- [Dec 23: Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

A transformer, the design behind most of today's AI, does work that grows with the square of a text's length. Covalent's Ripple does work that grows in step with it. On one server processor core that put Ripple 3.6 times ahead of a transformer of the same width at 1,024 characters, and 9.4 times ahead at 2,048. This article explains why, what it means, and a second saving on top: Ripple drafting the next 64 characters in one pass, with sharper first guesses than the transformer.

## n against n²

Call the length of a text n. A transformer, introduced in the 2017 paper "Attention Is All You Need", lets every character look at every other character: n characters, each with n partners, so n × n, or n², comparisons in every layer. Ripple lets each character exchange information only with a few neighbors at each step, and takes a fixed number of steps, so its work is n times a constant. Double the text and a transformer does four times the work; Ripple does twice.

Writing works the same way. A model that writes text, such as the ones behind today's chat assistants, adds one piece at a time. A transformer that keeps its earlier work still compares each new character with every character before it, so each new character costs more as the text grows, and a whole answer costs about n². Ripple only consults the neighbors within its reach, so each new character costs the same however long the text gets.

| Time to read one text, one server processor core | Ripple (Covalent) | Transformer | Ripple's lead |
|---|---|---|---|
| 112 characters | 3.0 ms | 2.6 ms | transformer 1.2 times quicker |
| 256 characters | 5.8 ms | 7.2 ms | 1.2 times |
| 512 characters | 10 ms | 21 ms | 2.1 times |
| 1,024 characters | 17.4 ms | 62.1 ms | 3.6 times |
| 2,048 characters | 32 ms | 302 ms | 9.4 times |

From 1,024 to 2,048 characters, Ripple's time rose 1.8 times and the transformer's 4.9 times, close to the 2 and 4 that n and n² predict. On a very short text the transformer is still quicker, because its fixed costs are lower; n² starts to bite as the text grows.

## What it means

Longer texts become affordable. How much text a model can take in at once, its context window, is one of the main races in AI. For a transformer each doubling of the window costs about four times as much work; for Ripple, about twice. An earlier article in this series measured a lead of 35 times on a mailbox of 27,088 items.

Less memory. To compare every pair, a transformer fills a table with one score per pair of characters: for 2,048 characters that is about 4.2 million scores for each of its attention heads. Ripple needs no such table; its memory grows only in step with the text. On small chips, such as the NPU in an AI PC, memory is often the tighter limit.

Less energy. Work done is energy spent: on a 1,024-character job on the NPU of an AI PC, Ripple used about 1.5 times less energy than the transformer, as an earlier article in this series reported.

The trade. In one layer a transformer lets any character see any other. Ripple's reach widens step by step, so linking two characters far apart takes more steps. That is the price of n.

## A second saving: drafting in one step

n keeps each pass cheap. The second saving cuts how many passes are needed. Each design read 128 characters of Wikipedia text and gave 1, 16 or 64 separate answers in the same pass, each guessing one more character ahead. The method itself is not Covalent's: other researchers have published it for large language models ([Better & Faster Large Language Models via Multi-token Prediction](https://arxiv.org/abs/2404.19737) , 2024). It speeds up any design, and here it did so for all three by a similar amount.

| Time to write 64 characters, one text at a time | One pass of 64 characters | 64 passes of one character | Quicker by |
|---|---|---|---|
| Ripple (Covalent) | 2.4 ms | 128.7 ms | 54 times |
| Transformer | 2.7 ms | 150.4 ms | 56 times |
| Lattice (Covalent) | 6.8 ms | 406.9 ms | 60 times |

In these drafting versions, which only look back at what came before, Ripple's single pass over 128 characters was also a little quicker than the transformer's: 2.4 against 2.7 milliseconds. The two savings stack. Drafting cuts the number of passes for any design, and on longer texts each of Ripple's passes is also several times cheaper than a transformer's, as the first table shows.

## Where Ripple pulls ahead on drafting: the guesses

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

Make a text twice as long and a transformer does four times the work, while Ripple does twice. Make it ten times as long and the transformer does a hundred times the work, Ripple ten. That is why Ripple's lead keeps growing as texts get longer.

Turn bits into choices. Writing one character at a time, Ripple narrows the next character down to about 5 equally likely options and the transformer to about 5.6. Drafting 64 at once, Ripple's first character is down to about 10 options and the transformer's to about 14. By the 64th character both face about 30, close to the 33 left when all anyone knows is how common each character is.

## An everyday picture

A transformer reads like a room where everyone shakes hands with everyone: 10 people make 45 handshakes, 20 people make 190. Ripple reads like a phone tree, where each person calls a couple of neighbors and the news spreads in rounds: twice the people, twice the calls.

Drafting is like finishing a friend's sentence. You can usually call the next word, perhaps the one after; ask for the tenth word and you are guessing. Writing one character at a time is like a typist who rereads the whole page before every keystroke; drafting is like dictating the whole line at once. Ripple is the friend whose first few guesses are right more often.

## How fair was it

The times by text length were measured on Dec 23 on one server processor core, with untrained designs of the same width, one text at a time. For drafting, every design had the same width, the same 64,000 training passages in the same order and the same learning-rate schedule, with one training run each. Scores come from the first million characters of the benchmark's test part, which no design saw in training. Neither design reused work from its previous pass; a transformer normally does, so its 64-pass time here is an upper bound.

Footnote: a software-layer result on one server processor core; no NPU result is claimed. The times by text length were measured on Dec 23 with untrained designs; drafting scores come from one training run per design. The one-pass drafting method comes from published research and speeds up any design; the n against n² saving and the comparison of guesses are the Covalent results.

**Next in the Model architecture design series**

Guess, then check: a fast pass drafts the next characters and the model keeps the part it agrees with, measured in characters written per pass and time per character, on the processor, graphics chip and NPU of an AI PC.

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
