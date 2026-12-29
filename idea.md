# STEM AI for hard problems

> Covalent (covalentnpu.com) builds STEM AI for hard problems, on XUDA for the NPU, starting with power grids, battery scheduling, outage screening and markets.

Source: https://covalentnpu.com/  
Publisher: Covalent (covalentnpu.com)

Starting with power grids, battery scheduling, outage screening and markets. Built on XUDA. XUDA is our proprietary software architecture for chips.

[Read the founder's story](https://covalentnpu.com/founder) [View the deck](https://covalentnpu.com/deck.pdf)

## Picture our AI models as a black hole star

- **Ripple** Passes information between nearby characters
- **Ocean** Adds up the waves every letter makes
- **Lattice** One small rule on every square of a sheet
- **Spanner** Local stops, plus a few long shortcuts

**The curvature of spacetime around a black hole, seen through the bending of light** A comparison, not how the software works. The road network in the film follows a rule that is not yet tested on the NPU. The film was rendered in the cloud. The 4x in the film is measured: 2,048 characters in 6.51 ms, against 26.27 ms for a transformer on the same NPU. Black hole concept: Mohammad Asghar. Star positions: d3-celestial, Copyright (c) 2015, Olaf Frohn, [BSD license](https://covalentnpu.com/media/star-list-license.txt)

The picture

## Near a black hole, light has no map.

At each step it feels only the gravity where it is, and still the whole picture arrives. Covalent's AI models work in that spirit: each step uses what is near, and the answer spreads.

Blue and gold ripple rings around a black disc, seen from higher above the water

**Gravitational lensing of concentric rings, observed from a higher vantage point** The same rings around the same black hole, seen from higher up.

Where it starts

## Water drips into a pond. Nobody tells the far bank, yet the rings arrive.

A drop falling toward a dark pond at dusk, with rings spreading to a low bank

**The radial propagation of waves from a single point of disturbance** Rings from one spot, worked out with the wave equation and seen from just above the water. The drop, hills and sky are drawn.

The transformer, the standard design behind chat-style AI, compares every piece of a text with every other piece. Covalent's four designs, Ripple, Ocean, Lattice and Spanner, start from the pond instead. Each works mostly with what is near, one step after another, until the whole picture is there.

The NPU is built in much the same way: a sheet of small tiles that talk mostly to their neighbors.

Each design has its own scene below, and each scene has a picture. No picture is a photo or came from an image generator. A short program works out one equation, and the numbers it gives become the colors.

Rings spreading from one point, pale gold at the center and blue at the edges

**Concentric wavefronts emitted by a periodic point source**

Ripple

## The water stirs

The story begins with still water and one spot where it drips. A ring opens, and then another. No point of water sees the whole pond. Each feels only the points beside it, moves a little, and passes the movement on.

**Ripple**  reads a text this way. It passes information between nearby characters, instead of comparing every character with every other.

### How the picture comes about

- **The start**

A flat pond, laid over 32 tiles, the number on the NPU. One spot is pushed up and down in a steady rhythm.

- **The rule**

This is the wave equation, taken 1,721 small steps forward. Every point looks at its neighbors and moves toward them.

next height = 2 × height now − height before + speed² × how far the neighbors sit above or below

- **The color**

Height becomes color: troughs are dark, crests are pale. Near the drip, the crests turn gold.

- **What was invented**

Each tile carries the wave at a slightly different speed. That is why the rings kink where they cross from one tile to the next.

**What we ran on the NPU** 400 steps on 32,768 points, 0 wrong

Rings spreading from one drip, drawn from values the NPU computed

**Numerical solution of the wave equation for one oscillating source** Drawn from the values the NPU computed, Dec 29, 2026.

What we ran

The wave equation on a sheet of 128 by 256 points, for 400 steps, with one drip. Five separate runs.

Result

0 wrong of 32,768 heights at the end, and 0 wrong of 1,638,400 heights over 50 recorded moments. The largest gap from a double precision calculation was 0.0043% of the wave's peak.

Regression

NPU heights against double precision: R² above 0.99999999, p below 1e-300.

Time

3.35 ms on the NPU, against 4.16 ms on one processor core and 1.72 ms on four threads of the same PC.

What was different

On even water, one drip is 5.5% away from the textbook formula. The processor shows the same gap, so it comes from the sheet, not the chip.

The constant, worked out backwards

The wave speed built in was 0.5 squares per step. The NPU's rings fit 0.4975. Theory predicts 0.4976 for a sheet this coarse. With the sheet's own speed for every wavelength, the gap from the textbook falls from 5.5% to 0.08%.

Many overlapping ring patterns in blue with gold peaks

**The interference of thirty-two circular waves**

Ocean

## Then it rains

One drip is a tidy story, but a sentence has many letters. In **Ocean** , every letter is a raindrop, and the rings run into each other.

Where two crests meet, the water stands higher. Where a crest meets a trough, they cancel. The meaning is not in any single ring. It is in the pattern they make together.

### How the picture comes about

- **The start**

Thirty-two raindrops, one for each tile, each with its own ring width.

- **The rule**

Plain addition. At every point, take the height of all 32 waves and add them up. Each wave fades with distance.

height at a point = the sum of all the waves passing through it

- **The color**

The deeper blues are low water and the paler blues are high. Only the highest peaks, where waves agree, are gold.

- **What was invented**

Where each drop lands inside its tile, and how wide its rings are.

**What we ran on the NPU** 32 drips at once on 32,768 points, 0 wrong

Many overlapping rings, drawn from values the NPU computed

**Numerical solution of the wave equation for thirty-two oscillating sources** Drawn from the values the NPU computed, Dec 29, 2026.

What we ran

The same wave equation with 32 drips at once, and then each drip alone. Five separate runs.

Result

0 wrong of 32,768 heights at the end, and 0 wrong of 1,638,400 heights over 50 recorded moments. The largest gap from a double precision calculation was 0.045% of the peak.

Regression

NPU heights against double precision: R² above 0.9999998, p below 1e-300.

What was different

All 32 drips together match the sum of the 32 single drips to within 0.0015% of the peak, not perfectly. Whole numbers are rounded at every step.

A maze flooded by blue wavefronts from a gold center

**Shortest-path distances propagating through a maze from a single origin**

Lattice

## The water meets a wall

Now the pond has walls. Water poured in at the gold spot feels its way along corridors, around corners and into every dead end. When it stops, every spot in the maze knows its shortest way back, and no spot ever saw the maze.

**Lattice**  is a sheet of graph paper on which every square follows the same small rule about its neighbors, again and again. It is the smallest of the four. It got 85% right on Covalent's own 3,000-question benchmark with about 121,000 weights, the numbers a model learns. The transformer it was compared with has about 599,000 and got 70%. [See the test](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures) .

### How the picture comes about

- **The start**

A maze of 1,440 rooms, 48 across and 30 down, with some walls opened so that streams can meet again.

- **The rule**

Each spot asks its neighbors how far they are from the gold spot, takes the smallest answer and adds one step.

time to reach a spot = the smallest time among its neighbors + one more step

- **The color**

Each band, from dark to pale, is one equal stretch of travel time. Gold is where the water arrived first.

- **What was invented**

The maze. The travel times through it are worked out exactly as the rule says.

**What we ran on the NPU** 100 mazes, 3,276,800 points, 0 wrong

A maze flooded from a gold center, drawn from distances the NPU computed

**Shortest-path distances through a maze** Drawn from the values the NPU computed, Dec 29, 2026.

What we ran

100 mazes of 128 by 256 points, each solved by the rule above. Five separate runs. Then 3,200 small mazes, twice.

Result

0 wrong of 3,276,800 points against the exact shortest distances. All 3,200 small mazes were exact too, so the true failure rate for mazes like these is below 0.1%, with 95% confidence.

Time

14.8 ms per maze on the NPU, against 0.37 ms for the best ordinary method on one processor core of the same PC. The processor is about 40 times faster here.

What was different

The rule moves in eight directions, so the bands look slightly angular beside a true circle.

A web of fine blue roads with a few gold highways

**The structure of a graph spanner: a sparse network with bounded detours** Drawn from the rule described here, which is not yet tested on the NPU.

Spanner

## The long way round

Passing news from neighbor to neighbor has a price: far is slow. Countries solved this long ago with highways.

**Spanner**  is built in that spirit, like a subway map with express lines. It has mostly local stops, plus a few long shortcuts, so that words at opposite ends of a question can reach each other quickly.

### How the picture comes about

- **The start**

900 places, set out the way a sunflower arranges its seeds, and 10,835 possible local roads between them.

- **The rule**

Take the roads from shortest to longest and build one only if it saves a long detour. Only 2,268 survive, about one in five.

keep a road only if the trip without it would be more than 1.5 times as long

- **The color**

Fine blue lines are local roads. The same kind of rule then runs again for every fifth place, in pale blue, and for every twentieth, in gold: the highways.

- **What was invented**

The places, and the curves of the roads. The rule measures straight lines.

Together

## Four travelers, one question

Which design is best? It depends on the ground. Think of a pub quiz. One friend knows sport, another history, another music. You don't need a genius at the table. You need friends who know different things, and a sense of whom to believe when two of them shout different answers.

Large AI systems use a [mixture of experts](https://arxiv.org/abs/1701.06538) : many small specialists inside one big model, with a router that picks a few for each piece of the work. Covalent's version is a looser cousin, a team of separate small models. The team learns which model's answer to trust when they disagree. If one part of an answer looks weak, it repairs only that part.

| Plain English to database query, 4,209 questions | Exact | Right answer |
|---|---|---|
| Ripple alone | 47.4% | 57.1% |
| General model alone (Qwen3, 1.7 billion weights) | 54.2% | 62.7% |
| Three small Covalent models as a team | 60.0% | 70.7% |
| The team, plus the general model on the hardest 70% | 73.8% | 83.2% |

Real test on WikiSQL, a public benchmark, with questions held out of training. Exact means every part of the query was right. Right answer means it returned the correct result. Covalent's models were trained on WikiSQL's practice questions and the general model was not, so the lead holds for this task only. [Full results](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark) .

The same idea, at the largest scale

## The same rings, bent

The same rings lying flat, like ripples on a pond

Blue and gold ripple rings bent up and over a black disc

**Concentric rings in the absence of gravity, for comparison** The same flat rings both times, seen from just above the water. Only gravity changes.

**The same concentric rings under spacetime curvature** Black hole concept: Mohammad Asghar

Now take the rings from the pond and set them around a black hole. Nothing is done to the rings. Yet the far side rises up and arches over the top, the shape made famous by the film [Interstellar](https://arxiv.org/abs/1502.03808) . You are seeing behind the hole.

The light has no map of the black hole. At each step a ray responds only to gravity at the spot where it is, and turns a little. Many small turns later, the arch is there.

That is the idea the four designs share. Water feels the water beside it. Raindrops add up wherever they meet. A square asks its neighbors. A road map works through local streets, with a few highways for the long trips.

The team ends the way the picture does. Every point of a photograph is where light arriving by its own route meets the eye. Several models take their own routes through a question, and their answers meet in one place.

### How the picture comes about

- **The start**

A flat ripple around a black hole that does not spin, and an eye ten degrees above the water.

- **The rule**

Einstein's equations say how a ray of light bends. The program follows each ray backwards, from the eye to the place it came from, in small steps.

pull toward the center = 1.5 × size of the black hole × (sideways motion)² ÷ distance⁴

- **The color**

A ray that lands on a crest is pale, and on a trough dark. Rings close to the hole are gold. One side is brighter because the rings are set to orbit, and light from something moving toward you brightens.

- **What was invented**

The ripple itself. A real black hole is ringed by hot gas, not water.

**What we ran on the NPU** 1,600,000 light rays, 0 wrong

Ripple rings bent around a black disc, drawn from light rays the NPU computed

**The trajectories of light near the edge of a black hole** Drawn from the values the NPU computed, Dec 29, 2026.

What we ran

First 32,768 light rays in five runs, then 1,600,000 rays in two runs, enough for the picture here. Each ray was followed with u″ = 1.5u² − u, where u is one over the distance from the hole.

Result

0 wrong of 32,768 rays. In the larger run, each ray was checked at three meetings with the rings: 0 wrong of 4,800,000. In the main image, rays landed within 0.0024 hole radii of a finer calculation.

Regression

Where 449,956 NPU rays landed, against the finer calculation: slope 0.9999975, R² 0.999999994, p below 1e-300.

Time

For 32,768 rays: 1.21 ms on the NPU, against 0.93 ms on one processor thread and 0.21 ms on 16 threads of the same PC.

What was different

At the edge of the shadow, 10 of the 32,768 rays were called differently from the textbook edge, which has 840 rays falling in. Those rays pass within 0.6% of the edge and were still falling in when the program stopped. In the larger run, 374 rays that pass right at that edge land up to 2.21 hole radii from the finer calculation. The processor gives the same values, so the cause is step size and rounding, not the chip.

The constant, worked out backwards

The 1.5 in the equation, recovered only from where 11,502 NPU rays landed, comes out at 1.49999. With the hole removed, it comes out at −0.00001, where 0 is exact.

Nine strengths of gravity

The constant was then set to nine values from 0.375 to 2.4, with 32,768 rays each. The NPU recovered each one within 0.000017 (p = 6e-41 for the nine points). We chose the nine strengths; they are not measurements of nature.

A branching power network, gold at the upper left and blue toward the right

**The response of a transmission network to a local increase in demand** The flow calculation behind this picture is not yet tested on the NPU. The grid solver is.

Power grids

## Where the idea touches ground

The same thought runs through Covalent's work on power grids. Ask for more power at one point of a grid and the effect travels outward, strongest nearby.

Covalent's grid solver is separate software from the AI models. It lets prices ripple across the NPU's tiles in the same spirit, before an exact finish settles the answer. [See the grid results](https://covalentnpu.com/grids) .

### How the picture comes about

- **The start**

A public model of Great Britain's transmission grid, with 2,224 points and 3,207 links (Bukhsh and McKinnon, University of Edinburgh, 2013).

- **The rule**

Add demand at the busiest point and let the flows settle, using the strength of every link in the data.

at every point, power in = power out

- **The color**

Gold is where the grid feels the change most. The shading steps outward to where it feels it least.

- **What was invented**

The extra demand. The layout is the one stored with the data, so it does not look like a map of Britain.

Notes for researchers

## How the runs were checked

Wrong means different

Every value was compared with the same whole-number calculation on a processor. For mazes, it was compared with the exact shortest distance. All runs were on December 29, 2026, on the NPU of one AI PC. Times are medians for one call, without loading the input or reading the answer back. The processor's wave and light-ray times use ordinary decimal numbers.

What went wrong first

The first small Ripple program gave wrong values at every point, the same way in five of five runs. It was a storage bug in the program, not the chip or the physics. Copying that one bug on a processor reproduced every wrong value, and it was fixed the same day.

What a p-value shows

A tiny p-value only rules out "no relation at all", and neighboring points are not independent. The stronger evidence is the count of wrong values and the largest gap.

Limits

These runs show that the NPU computes these equations correctly at this size. They say nothing about how well the language models read. The color, smoothing, glow and background sky were added on a processor.

[See what it solves](https://covalentnpu.com/applications) [See all results](https://covalentnpu.com/results) [Read the founder's story](https://covalentnpu.com/founder)
