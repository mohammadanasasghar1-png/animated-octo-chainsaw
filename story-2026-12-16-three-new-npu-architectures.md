# Three new AI architectures built for the NPU outscore the standard design on a held-out benchmark

> Covalent wrote its own small AI models from scratch, shaped like the NPU chip, and tested them against a standard model of the same size on 3,000 questions none of them had seen. All three new architectures passed comfortably; the standard design scored well below them.

Source: https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Wednesday, December 16, 2026 › Real test · AI models

Real test · AI models

Covalent wrote its own small AI models from scratch, shaped like the NPU chip, and tested them against a standard model of the same size on 3,000 questions none of them had seen. All three new architectures passed comfortably; the standard design scored well below them.

**Covalent**  · 1:40 PM ET, Wednesday, December 16, 2026 (New York) · 3 min read

Covalent today reported that three new architectures of small AI models it designed for the neural processing unit (NPU), the AI chip now built into new PCs, answered 84 to 91 percent of questions exactly right on a held-out benchmark. A standard model of the same size, built on the transformer design behind ChatGPT-style systems, scored 70 percent at its best setting.

The result matters because almost every AI model in use today was designed for graphics chips (GPUs), which have huge shared memory and are good at one giant calculation at a time. NPUs work differently: they are made of many small tiles that each talk mostly to their neighbours. Covalent's bet is that a model shaped like the chip, rather than squeezed onto it, can do more with less.

## What the models had to do

The job was practical. Each model reads a plain-English question, such as “how many lawyers in Boston?” or “list partners at Goldman Sachs from the class of 1990”, and turns it into an exact database query over a 44,000-person professional directory. A query is either exactly right or wrong: the right filters, the right grouping, the right sort, the right limit. Partly right counts as wrong.

Every model read the question one letter at a time, with no dictionary of words, made its answer in a single pass, and was trained on the same practice questions for the same number of steps.

## Why the benchmark was held out

Covalent's own held-out benchmark has 3,000 questions written in 36 ways of phrasing that never appeared in training, about firms the models had never seen. It was set aside before testing began and nobody looked at which questions the models got wrong, so no model could be tuned to it, even by accident. Each of Covalent's architectures was trained three separate times from scratch; the score is the average.

#### Share of held-out benchmark questions answered exactly right

Waves: Ripple454k weights · average of 3

90.7%

Lattice121k weights · average of 3

85.1%

Waves: Ocean552k weights · average of 3

84.9%

Spanner570k weights · average of 3

84.4%

Standard design (transformer)599k weights · best of 3 settings

70.2%

## What the 3,000 questions look like

The questions are the kind a recruiter, fundraiser or analyst types into a search box, casual wording included. They fall into three types, and each can ask about up to three things at once. The examples in each box are made up in the same style; the real benchmark questions stay private.

By type of question

**Count** 983 questionsAnswer with one number.how many engineers live in Denver?number of senior people in healthcare?

**List people** 960 questionsReturn the matching people, most senior first.show me teachers in Ohiowho are the directors working in media?

**Rank or break down** 1,057 questionsGroup the matches and order the groups.which cities have the most nurses?break down lawyers by graduation decade

By what the question asks about (a question can ask about several)

**Employer** 693 questionsWho people work for.how many people work at a large bank?

**Job function** 645 questionsWhat people do, such as law or marketing.list the software engineers

**Graduation year** 639 questionsA class year, a range or a decade.who graduated between 2005 and 2010?

**Place** 608 questionsA city, state or country.count the alumni in Texas

**Career stage** 601 questionsEarly, mid, senior or retired.show early-career analysts

**Seniority** 587 questionsAssociate up to partner and executive.vice presidents and above in finance?

**Industry** 554 questionsSector, such as banking or healthcare.top cities for people in energy

By how many conditions the question combines

**None** 349 questionsEveryone in the directory.show everyone

**One** 1,332 questionsA single condition.how many retirees are there?

**Two** 962 questionsTwo conditions together.list consultants in Chicago

**Three** 357 questionsThree conditions together.5 senior marketers in California at tech firms

Scores are reported for the benchmark as a whole, not per category. Breaking a held-out benchmark down by where models fail would invite tuning to it, so per-category scores will come from a separate practice set.

## The three architectures

Lattice is the smallest. Picture a sheet of graph paper where every square follows the same small rule about its neighbours, again and again, like a crystal growing. It reached 85 percent with about 121,000 weights, the adjustable numbers a model learns. That is about a fifth of the transformer's size.

Waves is the best scorer. Each letter sends out ripples that spread across the sentence and overlap, like raindrops landing on a pond. Its Ripple member scored 90.7 percent and its Ocean member 84.9 percent.

Spanner works like a subway map with express lines: mostly local stops, plus a few long shortcuts so words at opposite ends of a question can reach each other quickly. It scored 84.4 percent.

## How fair was the comparison?

The transformer got the same data, the same number of training steps and the same way of reading letters. Because transformers are sensitive to how fast they learn, Covalent tried three learning speeds and reported the best one; the other two scored 39 and 21 percent.

On 40 extra questions written by hand, the new architectures got 36 or 37 right on average and the transformer 31. On an earlier set of 40, a simple rules-based system of the kind many dashboards use today got 4.

## What is not proven yet

The transformer was run once per setting, while Covalent's architectures were run three times each. Its gap, 15 to 20 points, is larger than the 4 to 8 point spread between runs of the same architecture, so the ranking is unlikely to flip, but a fuller rerun is planned. The three architectures sit within noise of each other except Ripple, which leads.

This is one task. A public benchmark that outsiders can check is next, and the energy each answer costs on battery has not been measured yet.

### Key numbers

Questions in the held-out benchmark

3,000

Ways of phrasing never seen in training

36

Best score (Ripple)

90.7%

Smallest model at 85% (Lattice)

121k weights

Standard design, best setting

70.2%

Training runs per architecture

3

### Words used here

NPU

Neural processing unit: the AI chip inside new PCs, made of many small tiles.

Weights

The adjustable numbers a model learns. More weights usually means a bigger, hungrier model.

Transformer

The standard design behind ChatGPT-style models, built for graphics chips.

Held-out benchmark

A test set put aside before testing and never inspected, so nothing is tuned to it.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [Tiny NPU-native model answers 1,000 times faster and five times more accurately than a general model](https://covalentnpu.com/story-2026-12-16-tiny-npu-model-1000x-faster.html) 9:15 AM ET · 1 min read
- [Given the same size budget, the new architectures score 82 to 91%; the standard design scores 34%](https://covalentnpu.com/story-2026-12-16-equal-size-budget.html) 3:30 PM ET · 1 min read
- [Built for the chip, the models run almost entirely on the NPU, not the CPU](https://covalentnpu.com/story-2026-12-16-running-on-the-npu.html) 9:15 AM ET · 1 min read
- [Next benchmark: a public one outsiders trust, then the energy cost of each answer](https://covalentnpu.com/story-2026-12-16-next-public-benchmark.html) 3:20 PM ET · 1 min read
- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Wednesday, December 16, 2026
