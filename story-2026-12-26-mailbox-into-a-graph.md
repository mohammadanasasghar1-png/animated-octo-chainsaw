# Covalent's Ripple reads a whole mailbox 7.9x faster than a transformer, and more accurately

> Covalent's Ripple read a real mailbox in 25 milliseconds, against 193 for a full transformer, and named more hidden topics. Turned into a graph, the same mailbox answered 23 of 24 questions within its first five results, against 10 for ordinary mail search.

Source: https://covalentnpu.com/story-2026-12-26-mailbox-into-a-graph.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Saturday, December 26, 2026 › Real test · email as a graph

Real test · email as a graph

**Covalent**  · 8:20 PM ET, Saturday, December 26, 2026 (New York) · 4 min read

## Abstract

Years of email hold answers that are hard to find again, because a mailbox stores messages as a list and leaves out how they connect. A standard transformer can work the connections out, but it compares every item with every other item, so twice the mail means about four times the work. Covalent presents two answers, tested on one real mailbox of 2,346 threads and 1,040 people. The first is Ripple, an AI design whose work grows only in step with the mail. It read the mailbox in 25 milliseconds on one server processor core, against 193 for a full transformer, 7.9 times faster, and its lead reached 35 times on eight copies of the mailbox. It was also more accurate, naming the topic of 64.7 out of 100 emails whose text was hidden, against 57.8. The second is a graph that ties each email to its people and subject once and then only adds new mail. Searching it put the right email in the first five results for 23 of 24 questions, against 10 for one ordinary mail search.

**Earlier in the Model architecture design series**
- [Dec 24: Pound for pound, Covalent's small AI designs out-read a same-size transformer on long reading jobs](https://covalentnpu.com/story-2026-12-24-pound-for-pound-long-reading-jobs.html)
- [Dec 23: Covalent's Ripple design does long-email-sized jobs 3.7x faster, with 1.5x less energy, on an AI PC](https://covalentnpu.com/story-2026-12-23-ripple-long-jobs-faster-less-energy.html)

Covalent's Ripple read an entire mailbox in 25 milliseconds, against 193 for a full transformer, and understood more of it. Then Covalent turned the same mailbox into a graph, and finding an old email became easier too: the right one was in the first five results for 23 of 24 questions, against 10 for ordinary mail search. Reading and searching are two different jobs, and this is a win on each.

## The first win: reading everything

In a reading job, the whole mailbox goes in and an answer about every email comes out. A transformer does this by comparing everything with everything. For the 3,386 items here, threads and people together, that is about 11.5 million pairs. Ripple passes information between neighbors instead. It needed no graph to do it, only the mail in date order.

#### Time to read the whole mailbox once (milliseconds, lower is better)

Full transformerevery item against every item

193 ms

Ripple with the graph (Covalent)date order and links

30 ms

Transformer with the graphlinks only

28 ms

Ripple, no graph needed (Covalent)plain date order

25 ms

Ripple on links only (Covalent)fastest in the test

18 ms

## The lead grows with the mailbox

Twice the mail means about four times the work for a full transformer and about twice the work for Ripple. The more there is to read, the further ahead Ripple gets.

| Size of the mailbox | Ripple | Full transformer | Ripple's lead |
|---|---|---|---|
| A quarter, 846 items | 6.6 ms | 19.8 ms | 3.0 times |
| The real one, 3,386 items | 25 ms | 193 ms | 7.9 times |
| Eight copies, 27,088 items | 336 ms | 11,632 ms | 35 times |

## Faster, and more accurate

Speed counts only if the model understands what it reads. So the text of some emails was hidden, and each model had to name the topic from what surrounded it: the people, the dates and the neighboring emails. The mail was split four different ways, with new hidden emails each time and the same number of training steps for every model. Ripple finished ahead of the transformer all four times.

| Hidden topics named, out of 100 | Ripple | Ripple with the graph | Full transformer |
|---|---|---|---|
| Split 1 | 65.0 | 66.3 | 56.0 |
| Split 2 | 64.7 | 65.6 | 61.0 |
| Split 3 | 62.2 | 63.5 | 57.9 |
| Split 4 | 66.9 | 66.9 | 56.3 |
| Average | 64.7 | 65.6 | 57.8 |

Always guessing the most common topic scores about 27, and counting the topics of the same people's other emails about 42.

## The second win: finding one email

In a search, a question goes in and one email should come out. This is where the graph shines. Take four emails from a job search. The people and messages here are invented for illustration. In an inbox they are four lines in a list, with hundreds of others between them. In a graph, each is tied to the people on it and to what it is about.

#### Four invented emails as a graph. The thick line answers: where did the transcript sent to Northlight come from?

Now ask: where did the transcript sent to Northlight come from? No single email says. In the graph it is a short walk. Start at Daniel Ortiz, step to the application of March 5, step to "Transcript", step to the email of March 3, and arrive at Priya Rao, the registrar. Four steps, and no other email had to be opened.

On the real mailbox, 24 questions were asked, such as finding an old transcript. The graph put the right email in the first five results 23 times. One ordinary mail search using the same words did so 10 times. A lookup takes about 5 milliseconds and runs no AI model at all.

Four steps, on the real mailbox

**1. Collect** read onlySubjects, dates, people and short previews are read. Nothing in the mailbox is changed.

**2. Leave out** privacy firstPrivate mail and newsletters are dropped, and codes, addresses and phone numbers are removed.

**3. Link** 2,526 person linksEach thread is tied to the people on it, its topic, and any course or application it belongs to.

**4. Add** every other dayNew mail joins the saved graph. Nothing is rebuilt.

The graph also helps other designs. A transformer told to follow only its links dropped from 193 milliseconds to 28. Ripple was already at 25 without it, and on the links alone it took 18.

## Three ways to read it

Technically: on 3,386 nodes, Ripple's cost is linear in input size and full self-attention's is quadratic. One forward pass took 24.5 ms against 193 ms at the same width, with 64.7% against 57.8% mean accuracy on masked-topic classification over four splits.

In plain words: Ripple listens to its neighbors instead of questioning everyone, so it finishes in about an eighth of the time, and it still gets more answers right. The graph writes the connections down once, so a question can follow them.

As an everyday picture: at a party of 1,000, everyone shaking hands with everyone takes about 500,000 handshakes. Greeting the people next to you stays quick at any size. That is Ripple. The graph is the index at the back of a book: it takes a question straight to the right page.

Footnote: a software-layer result from one mailbox on one server processor core. Speed was timed with untrained models, and the larger size is copies of the same mailbox. On very small jobs a transformer can still be quicker: 2.6 milliseconds against 3.0 on a 112-character text. Topics were assigned by keyword rules. The search questions were written by the graph's builder, and 18 of the 24 were about key documents filed by hand.

### Key numbers

Time to read, Ripple / full transformer

25 / 193 ms

Lead on eight times the mail

35 times

Hidden topics named, Ripple / full transformer

64.7 / 57.8 of 100

Right email in top five, graph / mail search

23 / 10 of 24

Size of the mailbox graph

2,346 threads, 1,040 people

### Words used here

Graph

Points joined by links. Here the points are emails, people and topics.

Transformer

The standard AI design since the 2017 paper "Attention Is All You Need".

Ripple

A Covalent design that passes information between neighbors instead of comparing everything with everything.

Thread

An email and all its replies, counted as one.

Millisecond

One thousandth of a second.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Saturday, December 26, 2026
