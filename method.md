# Ripple and Certify

> How one grid hour is solved on the NPU: prices ripple across 32 tiles, an exact finish lands the answer, and a certificate proves it optimal or infeasible.

Source: https://covalentnpu.com/method.html  
Publisher: Covalent (covalentnpu.com)

The method

How one grid hour is solved on the NPU and proven exact

Illustration: prices rippling across the tiles

## The Idea in Three Pictures

The shape of the problem matches the shape of the chip

### A Grid Is a Sheet of Markets

Each bus is a local market whose price is the cost of the last unit it needs. Lines are trade routes with limits; when one fills, prices on either side pull apart. That gap is congestion.

Clearing the grid means finding every price and flow at once, at the lowest total cost, with every line inside its limit.

- Buses
- Lines with limits
- Hourly demand

### The NPU Is a Sheet of Tiles

The NPU in a new AI PC is 32 small compute tiles, each with its own memory, each wired to its neighbours.

A grid is a sheet of buses wired to their neighbours. Each tile holds a patch of the grid and talks only to the tiles beside it.

- 32 tiles
- Neighbour to neighbour
- Low power

### Prices Ripple Like Waves

Analogy: an auctioneer calls out prices, sees who is short and who has surplus, and adjusts until everything clears. Here each tile is a local auctioneer.

A price change at one tile spreads to its neighbours round by round, like a ripple crossing a pond, until the whole grid settles.

- Analogy
- Integer arithmetic
- Bit-exact

## One Hour, Three Stages

The NPU does the heavy, repeated work; the CPU lands and checks the answer


### Ripple on the NPU

Prices and flows update round by round on 32 tiles, each tile talking only to its neighbours


### Exact Finish

The CPU lands the exact answer from the tiles' result


### Certificate

Every line legal and the price floor equal to the plan's cost, or a proof that no plan exists

## Check a Certificate by Hand

Linear programs have a built-in referee: a price floor that no plan can beat

Bus A has a $20 plant and needs 20 MW. Bus B has a $50 plant and needs 60 MW. Each plant can make up to 100 MW, and the line from A to B carries at most 30 MW.

The plan: A's plant makes 50 MW, 20 for A and 30 sent to B, which fills the line. B's plant makes the other 30 MW. Prices: $20 at A, and $50 at B because the line is full.

The plan's cost, a ceiling

$2,500

50 × $20 + 30 × $50

The price floor, from duality

$2,500

$20 × 20 + $50 × 60 − 30 × $30

Verdict

Optimal

Ceiling equals floor, so no plan is cheaper and the prices are the true market prices

The engine runs this check on every hour, with thousands of buses instead of two.

## What Each Step Guarantees

Ripple

Integer arithmetic on the tiles, so the chip's output matches a CPU copy bit for bit. In the Dec 14 rerun all 693 chip items matched in every run.

Exact finish

The answer is exact, not close: the same lowest cost as HiGHS, the standard open solver, to within 1e-8.

Certificate

Every hour ends certified optimal or proven to have no solution, never just given up.

Record

France 2019 on the NPU: 25,200 grid-hours, 25,194 matching HiGHS, 6 proven infeasible, 0 disagreements. A later phase on other countries has one miss, kept on the record.

## Measured on the Chip

On the 9,241-bus grid the NPU route takes about 16 ms per hour, against 0.36 s per hour for each HiGHS worker solving from scratch (Dec 7).

Up to 18.4x faster and 19.7x less energy than HiGHS solving each hour from scratch on its best 8 cores. Real tests on the NPU.

NPU route, above idle **19–22** W

HiGHS drew 28–37 W on the same jobs, on battery, Dec 14

## What Stays Private

The step-by-step recipe, meaning how the grid is mapped to the tiles, the number format and how the finish is chosen, is left out until the provisional patent is filed. It can be shared with investors under NDA after filing.

[See the Results](https://covalentnpu.com/results.html)
