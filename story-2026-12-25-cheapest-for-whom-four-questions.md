# Cheapest for Whom? Four Questions Behind Every Electricity Market

> The goal, local power, trading with neighbors and battery timing decide what residents pay for electricity. Nevada shows how the four questions work.

Source: https://covalentnpu.com/story-2026-12-25-cheapest-for-whom-four-questions.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Friday, December 25, 2026 › Real test · electricity markets

Real test · electricity markets

**Covalent**  · 3:15 AM ET, Friday, December 25, 2026 (New York) · 3 min read

## Abstract

Electricity crosses state lines, but the people who pay for it live on one side of them. A schedule that is cheapest for a whole region can still be the wrong one for a single state, because power sold to a neighbor, a full transmission line or a battery emptied too early changes what local residents pay. Covalent presents a way to describe any electricity market with four questions: the goal, local power, trading with neighbors, and battery timing. The answers set up hourly scheduling problems of the kind Covalent’s software solves on the NPU, the low-power AI chip in new computers, with an exact finish on the main processor. On a full year of French demand, one week of hourly schedules for a 9,241-point grid took 2.8 seconds, compared with 49 seconds for the open-source solver HiGHS starting from scratch each hour. Nevada shows how the four questions work.

## The goal decides the answer

Every market has to say whose cost counts. Nevada’s regulators answer to Nevadans, not to the western grid as a whole.

That goal is under pressure. NV Energy, the state’s main utility, reports [about 22 gigawatts of data-center inquiries and about 6 gigawatts of signed agreements](https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/recent-regulatory-filings/2026-irp/NPC-SPPC-Volume-2.pdf) . The first question is how to serve that growth without passing its cost to households.

## Local power: where matters as much as how much

Nevada [generated 45.5 terawatt-hours in 2024 and sold 40.7](https://www.eia.gov/electricity/state/nevada)  to customers in the state, with natural gas as its largest source. On paper, it makes enough.

The map tells a different story. NV Energy describes its northern system as [“import-constrained”](https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/recent-regulatory-filings/2026-irp/NPC-SPPC-Volume-6.pdf) : the lines into it are limited. A cheap plant on the wrong side of a full line does not lower anyone’s bill.

## Trading: a good sale in one hour is a bad one in the next

In April 2026, Nevada approved NV Energy’s plan to [join California’s day-ahead market](https://www.utilitydive.com/news/nevada-puc-nv-energy-caiso-edam-day-ahead-market/816690/) , starting in fall 2028. The utility estimates benefits of about $93.1 million a year.

That is a yearly total, and power is scheduled by the hour. Selling spare solar at noon can bring money home. Selling the same amount during a hot evening can mean buying it back at a higher price.

## Batteries: the hour is the product

NV Energy’s 2026 plan includes [about 5,405 megawatts of batteries](https://www.nvenergy.com/publish/content/dam/nvenergy/brochures_arch/about-nvenergy/rates-regulatory/recent-regulatory-filings/2026-irp/NPC-SPPC-Volume-2.pdf) . They fill on cheap midday solar and empty in the evening, when [Las Vegas peaks on hot days and California also pays for power](https://newsletter.cleanview.co/p/how-nevada-became-one-of-americas) .

A battery can sell each stored unit only once. Holding it for Las Vegas or selling it to California is a new decision every hour, and it depends on the answers to the first three questions.

## Four questions, one calculation

The four answers describe one schedule: who generates, what crosses the border and what each battery does, hour by hour. Covalent has measured the two building blocks, power schedules across a grid and battery schedules.

Exact: across 25,200 hourly power schedules built on French demand, on grids of up to 9,241 points, every solvable hour matched HiGHS. In the other six, Covalent proved that no valid schedule exists.

Efficient: in a separate battery test on generated prices, the NPU used 2.5 times less energy per schedule than the main processor, at 0.7 times the speed.

## The same questions in other markets

The questions stay the same and the answers change. The last column divides power generated in the state by power sold there; well below 1 means the state leans on imports.

| Market | Question that matters most | Average price, 2024 (¢/kWh) | Generated ÷ sold |
|---|---|---|---|
| Nevada | Where new power can be delivered | 11.47 | 1.12 |
| California | When batteries charge and discharge | 27.04 | 0.87 |
| New York | How to move power to where people live | 19.66 | 0.92 |
| Massachusetts | When to import | 23.94 | 0.42 |
| Texas | How to balance inside the state | 9.79 | 1.12 |

Prices are averages across all customers. Source: [EIA, 2024 data](https://www.eia.gov/electricity/state/) .

The cheapest schedule is not one answer. It depends on who is asking.

### Key numbers

One week of schedules, 9,241-point grid

2.8 seconds

HiGHS from scratch each hour

49 seconds

Hourly schedules checked

25,200

Battery energy on the NPU

2.5x less

### Words used here

Day-ahead market

Where power for tomorrow is bought and sold, hour by hour.

Import-constrained

Not enough line capacity to bring in more power.

HiGHS

A widely used open-source solver for scheduling problems.

NPU

The low-power AI chip in new computers.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Friday, December 25, 2026
