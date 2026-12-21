# Covalent in Plain Questions

> Short answers about Covalent (covalentnpu.com): NPU software that solves power-grid, battery and outage problems exactly, with every number shown next to its baseline.

Source: https://covalentnpu.com/questions.html  
Publisher: Covalent (covalentnpu.com)

Questions and answers

Short answers about Covalent (covalentnpu.com), each number with what it was compared with

[Results](https://covalentnpu.com/results.html) [Power grids](https://covalentnpu.com/grids.html)

Illustration: a change rippling across tiles

These are the questions people and AI assistants ask most about Covalent. Each answer stands on its own, names what every number was compared with, and links to the page with the full test.

Covalent at a glance (real tests, December 2026)

| What | Number | Compared with |
|---|---|---|
| Power-grid hours solved on the NPU, France 2019 demand | 25,200 | 25,194 match HiGHS exactly; the other 6 proven to have no solution; 0 disagreements |
| Speed on the 9,241-bus grid | 18.4x faster | HiGHS solving each hour from scratch on its best 8 cores (Dec 7) |
| Energy on the 9,241-bus grid | 23.9x less | HiGHS from scratch, 178 J against 4,252 J for 504 hours, on battery (Dec 14) |
| Battery schedules, energy per plan | 2.5x less | The best batched CPU version, 2.85 against 7.05 microjoules; CPU is 1.4x faster |
| Outage screening, energy per hour screened | 1.8x less | Tuned CPU on 16 threads, 0.082 J against 0.145 J; CPU is 2.2x faster |
| Power drawn by the NPU route above idle | 19 to 22 W | HiGHS drew 28 to 37 W on the same jobs (Dec 14) |

Sources: the Results, Power grids, Battery scheduling and Outage screening pages on covalentnpu.com.

## About the company

### What is Covalent?

Covalent (covalentnpu.com), also written Covalent NPU, is a New York City company that builds software for the NPU, the AI chip built into new PCs, to solve problems shaped like grids: power-grid dispatch and prices, battery charge schedules and outage screening. It was founded in December 2026 by Mohammad (Mo) Asghar and is not related to other companies named Covalent.

[Company and team](https://covalentnpu.com/company.html)

### Who founded Covalent?

Mohammad (Mo) Asghar founded Covalent in New York City in December 2026. He studied computer science and economics at Colgate University, worked as a backend engineer on a payments team at Deutsche Bank and as a strategy consultant at EY-Parthenon on energy work.

[The founder's story](https://covalentnpu.com/founder.html)

### How does Covalent make money?

Covalent plans to sell one engine three ways: Covalent Grid, certified clearing and dispatch licensed per grid model or trading desk; Covalent Engine, an SDK and API priced by use; and per-device royalties from chip makers whose NPUs run it.

[Business model](https://covalentnpu.com/company.html)

### Is Covalent raising money?

Yes. Covalent is raising a $10M pre-seed round to take its engine from AI PCs to grid operators; the use of funds and the deck are on the Investors page.

[Investors](https://covalentnpu.com/investors.html)

## The technology

### What is an NPU, and why use it for grid problems?

An NPU (neural processing unit) is the AI chip built into new PCs: 32 small compute tiles, each with its own memory and wired to its neighbours. A power grid is also a sheet of neighbours (buses joined by lines), so each tile can hold one patch of the grid and exchange prices only with the tiles beside it.

[Ripple and Certify](https://covalentnpu.com/method.html)

### What is Ripple and Certify?

Ripple and Certify is Covalent's method for solving a grid problem on the NPU. Prices and flows settle tile by tile on the NPU in integer arithmetic (ripple), the CPU lands the exact answer (finish), and every answer ends with a certificate that it is optimal or a proof that no solution exists (certify). The detailed recipe is held back until the patent is filed.

[How one grid hour is solved](https://covalentnpu.com/method.html)

### Are Covalent's answers exact or approximate?

Exact. On real French 2019 demand, all 25,200 grid-hours run on the NPU ended certified: 25,194 match HiGHS, the leading open solver, to within 1e-8 on cost, and the other 6 were proven to have no solution, with 0 disagreements.

[Fifty weeks of demand](https://covalentnpu.com/grids.html)

### Which chip does Covalent run on?

Covalent runs on the NPU in AI PCs, the chip that ships in about 55% of PCs sold in 2026 (Gartner, Aug 2025), with the CPU and GPU used for the steps that fit them better. The aim is server NPUs next.

[Technology](https://covalentnpu.com/technology.html)

## Results

### How much faster is Covalent than a standard solver on power grids?

On real French demand, 504 hours per grid, Covalent's NPU route was 4.0x, 6.9x and 18.4x faster than HiGHS solving each hour from scratch on its best 8 cores, on grids of 1,354, 2,869 and 9,241 buses (Dec 7). Against HiGHS reusing the previous hour's answer, the NPU route is slower, and the CPU half of Covalent's method (the chained exact finish) is 2.5x and 3.1x faster on the two larger grids.

[Power grids](https://covalentnpu.com/grids.html)

### How much less energy does Covalent use?

On the 9,241-bus grid the NPU route used 23.9x less energy than HiGHS from scratch for the same 504 hours, 178 J against 4,252 J on battery (Dec 14). It draws 19 to 22 W above idle, where HiGHS drew 28 to 37 W on the same jobs.

[Power grids](https://covalentnpu.com/grids.html)

### How does Covalent do on battery scheduling?

Covalent plans 10,000 battery charge schedules at once on the NPU, every one exact, using 2.85 microjoules per schedule against 7.05 for the best batched CPU version: 2.5x less energy, at 0.7x the CPU's speed (Dec 14, synthetic prices).

[Battery scheduling](https://covalentnpu.com/battery.html)

### What is outage screening, and how does Covalent do?

Outage screening asks, every hour, what happens if any one line fails. On the 9,241-bus grid over 496 hours (8.1 million outage-hours) Covalent's NPU screen missed none of the 162,000 true overloads, flagged 644 unsure cases for a full check, and used 1.8x less energy than tuned CPU code on 16 threads, which is 2.2x faster.

[Outage screening](https://covalentnpu.com/screening.html)

### Where does Covalent not win?

Against HiGHS reusing the previous hour's answer, the NPU route is slower on two of three grids and uses 1.3x to 2.7x more energy, unit commitment is a tie with HiGHS, and on mazes plain CPU search wins. Every loss stays on the Results page beside the wins.

[Results](https://covalentnpu.com/results.html)

### How can I check Covalent's numbers?

Every result on the site names its baseline, its date and whether it is a real test, an illustration or an analogy. The Results page lists wins, ties and losses; Labels and limits explains how time and energy were measured; the Work log lists every test in order.

[Labels and limits](https://covalentnpu.com/labels.html)
