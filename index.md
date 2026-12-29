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

**The curvature of spacetime around a black hole, seen through the bending of light** Black hole concept: Mohammad Asghar. Star map: [d3-celestial](https://covalentnpu.com/media/star-list-license.txt)

On the NPU

## We ran it on the NPU.

Three models, the grid solver, and the physics in the pictures.

4.0x

faster than a transformer on the same NPU. Ripple reads 2,048 characters in 6.51 ms, and the transformer takes 26.27 ms.

120 of 120

test questions answered the same on the NPU as on a processor, by Ripple, by Ocean and by Lattice.

25,200

grid-hours of 2019 French power demand, 8,400 on each of three grids. The NPU and an exact finish solved each one, or proved that it has no solution.

Rings from one drip, many overlapping rings, a flooded maze and light bent around a black hole, running into one another from left to right
- **1,638,400** wave heights, 0 wrongOne drip, the wave equation
- **1,638,400** wave heights, 0 wrong32 waves at once
- **3,276,800** distances, 0 wrong100 mazes
- **1,600,000** light rays, 0 wrongEinstein's rule for light near a black hole

**One wave, thirty-two waves, a maze and the bending of light, computed on the NPU** Every shape here is drawn from values the NPU computed on December 29, 2026.

0 wrong means every value matched the same calculation on a processor. [Read the runs in full](https://covalentnpu.com/research-npu) .

The picture

## Near a black hole, light has no map.

At each step it feels only the gravity where it is, and still the whole picture arrives. We built Covalent's AI models to work that way: each step uses what is near, and the answer spreads.

Blue and gold ripple rings around a black disc, seen from higher above the water

**Gravitational lensing of concentric rings, observed from a higher vantage point** The same rings around the same black hole, seen from higher up.

Where it starts

## Water drips into a pond. Nobody tells the far bank, yet the rings arrive.

A drop falling toward a dark pond at dusk, with rings spreading to a low bank

**The radial propagation of waves from a single point of disturbance** Rings from one spot, worked out with the wave equation and seen from just above the water.

The transformer, the standard design behind chat-style AI, compares every piece of a text with every other piece. Covalent's four designs, Ripple, Ocean, Lattice and Spanner, start from the pond instead. Each works mostly with what is near, one step after another, until the whole picture is there.

The NPU is built in much the same way: a sheet of small tiles that talk mostly to their neighbors.

Each design has its own scene below, and each scene has a picture. Every picture is mathematics: one rule, worked out point by point, and the numbers become the colors. We ran the rules behind the waves, the mazes and the bending light on the NPU, and every value matched the same calculation on a processor.

Rings spreading from one point, pale gold at the center and blue at the edges

**Concentric wavefronts emitted by a periodic point source**

Ripple

## The water stirs

The story begins with still water and one spot where it drips. A ring opens, and then another. No point of water sees the whole pond. Each feels only the points beside it, moves a little, and passes the movement on.

**Ripple**  reads a text this way. It passes information between nearby characters, instead of comparing every character with every other. It gets 90.7% of Covalent's 3,000 benchmark questions exactly right, where a transformer of similar size gets 70.2%. On the NPU it reads 2,048 characters in 6.51 ms, and a transformer takes 26.27 ms. [See the benchmarks](https://covalentnpu.com/benchmarks) .

### How the picture comes about

- **The start**

A flat pond, laid over 32 tiles, the number on the NPU. One spot is pushed up and down in a steady rhythm.

- **The rule**

This is the wave equation, taken 1,721 small steps forward. Every point looks at its neighbors and moves toward them.

next height = 2 × height now − height before + speed² × how far the neighbors sit above or below

- **The color**

Height becomes color: troughs are dark, crests are pale. Near the drip, the crests turn gold.

- **What we added to the picture**

Each tile carries the wave at a slightly different speed. That is why the rings kink where they cross from one tile to the next.

**On the NPU** The wave equation, 400 steps on 32,768 points. 1,638,400 heights checked, 0 wrong. [Read the run →](https://covalentnpu.com/research-npu)

Many overlapping ring patterns in blue with gold peaks

**The interference of thirty-two circular waves**

Ocean

## Then it rains

One drip is a tidy story, but a sentence has many letters. In **Ocean** , every letter is a raindrop, and the rings run into each other.

Where two crests meet, the water stands higher. Where a crest meets a trough, they cancel. The meaning is not in any single ring. It is in the pattern they make together. Ocean gets 84.9% of the same questions exactly right, against 70.2% for the transformer.

### How the picture comes about

- **The start**

Thirty-two raindrops, one for each tile, each with its own ring width.

- **The rule**

Plain addition. At every point, take the height of all 32 waves and add them up. Each wave fades with distance.

height at a point = the sum of all the waves passing through it

- **The color**

The deeper blues are low water and the paler blues are high. Only the highest peaks, where waves agree, are gold.

- **What we added to the picture**

Where each drop lands inside its tile, and how wide its rings are.

**On the NPU** 32 waves at once on 32,768 points. 1,638,400 heights checked, 0 wrong. [Read the run →](https://covalentnpu.com/research-npu)

A maze flooded by blue wavefronts from a gold center

**Shortest-path distances propagating through a maze from a single origin**

Lattice

## The water meets a wall

Now the pond has walls. Water poured in at the gold spot feels its way along corridors, around corners and into every dead end. When it stops, every spot in the maze knows its shortest way back, and no spot ever saw the maze.

**Lattice**  is a sheet of graph paper on which every square follows the same small rule about its neighbors, again and again. It is the smallest of the four. It gets 85.1% of the same questions exactly right with about 121,000 weights, the numbers a model learns. The transformer has about 599,000, five times as many, and gets 70.2%. [See the test](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures) .

### How the picture comes about

- **The start**

A maze of 1,440 rooms, 48 across and 30 down, with some walls opened so that streams can meet again.

- **The rule**

Each spot asks its neighbors how far they are from the gold spot, takes the smallest answer and adds one step.

time to reach a spot = the smallest time among its neighbors + one more step

- **The color**

Each band, from dark to pale, is one equal stretch of travel time. Gold is where the water arrived first.

- **What we added to the picture**

The maze. The travel times through it are worked out exactly as the rule says.

**On the NPU** 100 mazes. 3,276,800 shortest distances checked, 0 wrong. [Read the run →](https://covalentnpu.com/research-npu)

A web of fine blue roads with a few gold highways

**The structure of a graph spanner: a sparse network with bounded detours** Drawn from the rule described here.

Spanner

## The long way round

Passing news from neighbor to neighbor has a price: far is slow. Countries solved this long ago with highways.

**Spanner**  is built in that spirit, like a subway map with express lines. It has mostly local stops, plus a few long shortcuts, so that words at opposite ends of a question can reach each other quickly. It gets 84.4% of the same questions exactly right, against 70.2% for the transformer.

### How the picture comes about

- **The start**

900 places, set out the way a sunflower arranges its seeds, and 10,835 possible local roads between them.

- **The rule**

Take the roads from shortest to longest and build one only if it saves a long detour. Only 2,268 survive, about one in five.

keep a road only if the trip without it would be more than 1.5 times as long

- **The color**

Fine blue lines are local roads. The same kind of rule then runs again for every fifth place, in pale blue, and for every twentieth, in gold: the highways.

- **What we added to the picture**

The places, and the curves of the roads.

Together

## Four travelers, one question

Which design is best? It depends on the ground. Think of a pub quiz. One friend knows sport, another history, another music. You don't need a genius at the table. You need friends who know different things, and a sense of whom to believe when two of them shout different answers.

Large AI systems use a [mixture of experts](https://arxiv.org/abs/1701.06538) : many small specialists inside one big model, with a router that picks a few for each piece of the work. Covalent builds a team of separate small models. The team learns which model's answer to trust when they disagree, and when one part of an answer looks weak, it repairs only that part.

| Plain English to database query, 4,209 questions | Exact | Right answer |
|---|---|---|
| Ripple alone | 47.4% | 57.1% |
| General model alone (Qwen3, 1.7 billion weights) | 54.2% | 62.7% |
| Three small Covalent models as a team | 60.0% | 70.7% |
| The team, plus the general model on the hardest 70% | 73.8% | 83.2% |

WikiSQL, a public benchmark, with questions held out of training. Exact means every part of the query was right. Right answer means it returned the correct result. Covalent's models were trained for this task, and the general model was not. [Full results](https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark) .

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

- **What we added to the picture**

The ripple. We set our own rings around the hole, where nature puts hot gas.

**On the NPU** 1,600,000 light rays, 0 wrong. A smaller run gave back the 1.5 in Einstein's equation as 1.49999. [Read the run →](https://covalentnpu.com/research-npu)

A branching power network, gold at the upper left and blue toward the right

**The response of a transmission network to a local increase in demand** Drawn from a public model of Britain's transmission grid.

Power grids

## Where the idea touches ground

The same thought runs through Covalent's work on power grids. Ask for more power at one point of a grid and the effect travels outward, strongest nearby.

Covalent's grid solver is its own software, separate from the AI models. Prices ripple across the NPU's tiles, then an exact finish settles the answer. The same exact finish, running on a processor, solves three weeks of a 9,241-point grid, hour by hour, in 0.86 seconds. HiGHS, the open solver we measure against, takes 2.70 seconds even when it reuses the last hour's answer. [See the grid results](https://covalentnpu.com/grids) .

### How the picture comes about

- **The start**

A public model of Great Britain's transmission grid, with 2,224 points and 3,207 links (Bukhsh and McKinnon, University of Edinburgh, 2013).

- **The rule**

Add demand at the busiest point and let the flows settle, using the strength of every link in the data.

at every point, power in = power out

- **The color**

Gold is where the grid feels the change most. The shading steps outward to where it feels it least.

- **What we added to the picture**

The extra demand. The layout comes with the data.

[See what it solves](https://covalentnpu.com/applications) [Read the NPU research](https://covalentnpu.com/research-npu) [See the benchmarks](https://covalentnpu.com/benchmarks) [Read the founder's story](https://covalentnpu.com/founder)
