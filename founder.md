# From Lahore to a Solo NPU Company

> Mohammad (Mo) Asghar, founder of Covalent: from Lahore to Colgate, Deutsche Bank and EY-Parthenon, to a solo NPU company.

Source: https://covalentnpu.com/founder  
Publisher: Covalent (covalentnpu.com)

Founder

The founder behind Covalent, and why this problem

Computed live in your browser. Tap to start a ripple.

Portrait of Mohammad (Mo) Asghar, founder of Covalent

Mohammad (Mo) Asghar, New York City

Founder

### Mohammad (Mo) Asghar

Founder, Covalent · New York City

A physics student from Lahore who became a computer scientist, a payments engineer and an energy strategy consultant, and then put all four to work on one problem: making the AI chip in new PCs solve power grids exactly.

Mo grew up in Lahore and came to Colgate University on a full-ride scholarship. He studied computer science and economics, worked in data analytics at a healthcare startup, wrote software for a bank's payments team, and spent the next years at EY-Parthenon on private-equity diligence, energy transition and supply chain work. In December 2026 he founded Covalent in New York City.

Education

BA, Computer Science and Economics, Colgate, magna cum laude

Before Covalent

EY-Parthenon · Deutsche Bank · BetterHealthcare

Research

Graph spanners, exact against approximate (2022)

Founded Covalent

December 2026, New York City

## The Path

Six stops, one thread: getting the exact answer

- Lahore, Pakistan

### Beaconhouse School System

Cambridge A-Levels with A* in Physics, A* in Chemistry and an A in Mathematics, after GCSEs with 4 A*s and 6 As.

Where the physics comes from: the waves and ripples that shape Covalent's engine start in a school physics lab.

- Hamilton, New York

### Colgate University, on a full-ride scholarship

BA in Computer Science and Economics, magna cum laude. An inaugural Presidential Ambassador. Co-author with Reyan Ahmed of “Large Network Visualization using Graph Spanners” (2022), a study of exact against approximate graph algorithms.

The trade-off between an exact answer and a fast one is the same trade-off Covalent is built on.

- New York City

### BetterHealthcare, data analytics

Part-time, on contract, for two years at a Series A startup that lets patients book care online. Worked across data, marketing and operations with the COO, CMO and CTO. Built more than 15 Looker dashboards on 20+ datasets for 2,500+ clients, and mapped how data moved between Salesforce, Snowflake and Looker.

A number is only useful when people can trace where it came from. Covalent names a baseline beside every result for the same reason.

- Cary, North Carolina

### Deutsche Bank, backend engineer

Backend development on a payments team in 2023, including tokenized-payment work.

Production systems where every transaction has to come out exactly right.

- New York City

### EY-Parthenon, strategy consultant

Private-equity due diligence and corporate strategy in industrials, then energy transition and supply chain work for energy, private-equity and venture clients.

Saw at first hand that grid clearing, dispatch and storage scheduling all reduce to one kind of maths: matching supply to demand on a network, under limits.

- New York City

### Covalent, founder, December 2026

Started Covalent to turn the AI chip in every new PC, the NPU, into an exact solver for power grids and markets. Works as a solo founder: more than 90 numbered tests in the first month, each logged against an outside baseline, losses included.

## Research Roots

The paper that started the thread from networks to Covalent

Research · 2022

### Large Network Visualization using Graph Spanners

Dr. Reyan Ahmed and Mohammad Asghar · May 2022

A network with tens of thousands of connections is unreadable when every line is drawn. A graph spanner keeps only a small share of the lines while guaranteeing that no route through the network gets more than a set factor longer. The paper built multi-level spanners, which show the most important points first and add detail level by level, and it compared exact answers from integer linear programming against fast approximation algorithms.

- **Exact against fast.**  The paper measured what exactness costs. Covalent's engine is built on the same trade-off: fast work on the NPU, then a check that proves the final answer exact.
- **Networks as one shape.**  Power grids, markets and people networks are all graphs. The paper is where Mo first worked with very large ones.
- **A model family named after it.**  The spanner family of Covalent's language models comes from this work: several levels of reach at once.
- **The way into language models.**  The research is how Mo first came to natural language processing, the field Covalent's own models now work in.

Background illustration: a network (grey) and a spanner of it (blue) that keeps every route within twice its shortest length.

## Why This Problem

The idea came from seeing grids and markets as the same thing

At EY-Parthenon, Mo kept meeting the same problem under different names. A grid operator clearing the next five minutes, a utility scheduling batteries, a buyer sourcing equipment across suppliers: each one matches supply to demand across a network, at the lowest cost, without breaking a limit. Grid operators re-solve it thousands of times a day on software built for the CPU era.

At the same time, more and more new PCs were shipping with an NPU, a chip made of a small grid of compute tiles that mostly sits idle. Mo's insight was that the chip is shaped like the problem. Each tile can act like a piece of the grid, passing changes to its neighbours the way ripples spread across water, while the computer's main processor checks that every final answer is exact.

“Anything to do with money is a market problem.”Mo Asghar, on why one engine can serve grids, storage and markets

That is why Covalent starts with power grids, where answers can be checked hour by hour against the best open-source solver, and then moves to the other problems that clear like a grid.

## How He Works

Fair tests, every result logged, losses published

Every Covalent result names its baseline. The comparison solver receives every tuning fix the engine gets, and where the baseline is stronger, the site says so on its own page. Results are numbered and logged as they happen, failures included, so an outside team can check them.

Covalent runs as one founder today. Every headline result is checked twice before it is published, and Mo sets the ideas, the bar for every test and every decision that leaves the company. The $3.5M round adds two senior engineers who keep that speed.

## Range in One Founder

The mix that grid and market optimization needs

**Physics and maths** The intuition behind the engine: local rules on tiles, and changes that spread like ripples.

**Computer science** Graph algorithms, backend systems, and the kernels and scheduler that run on the NPU.

**Economics and markets** Grids are markets: clearing supply against demand at the lowest cost is the core problem.

**Energy and finance** Consulting across energy, private equity and venture: who buys grid software, and why.

## Talk to the Founder

Investors, grid operators and NPU vendors welcome

[Email Mo](mailto:masghar@alumni.colgate.edu) [Investors](https://covalentnpu.com/investors) [Investor presentation (PDF)](https://covalentnpu.com/deck.pdf)
