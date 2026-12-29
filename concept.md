# Picture our AI models as a black hole

> Covalent (covalentnpu.com) builds small AI models and power-grid software for the NPU, the AI chip in new PCs. The idea behind the models, told from one drop of water to a black hole.

Source: https://covalentnpu.com/  
Publisher: Covalent (covalentnpu.com)

The Idea

Covalent builds small AI models and power-⁠grid software for the NPU, the AI chip in new PCs.

[Read the founder's story](https://covalentnpu.com/founder) [View the deck](https://covalentnpu.com/deck.pdf)

A ripple around a black hole, drawn from Einstein's equations. The black hole is the picture that ties the four designs together, not how the software works. Pictures on this page are illustrations, not measurements, and were not made on the NPU. The 4x in the film is measured: on the same NPU, Ripple reads 2,048 characters in 6.51 ms and a transformer in 26.27 ms. Black hole idea: Mohammad Asghar

The picture

## Near a black hole, light has no map.

At each step it feels only the gravity where it is, and still the whole picture arrives. Covalent's AI models work in that spirit: each step uses what is near, and the answer spreads.

Where it starts

## Water drips into a pond. Nobody tells the far bank, yet the rings arrive.

The transformer, the standard design behind chat-style AI, compares every piece of a text with every other piece. Covalent's four designs, Ripple, Ocean, Lattice and Spanner, start from the pond instead. Each works mostly with what is near, one step after another, until the whole picture is there.

The NPU, the AI chip in new PCs, is built in much the same way: a sheet of small tiles that talk mostly to their neighbors.

Each design has its own scene below, and each scene has a picture. No picture is a photo or came from an image generator. A short program works out one equation, and the numbers it gives become the colors.

Rings spreading from one point, pale gold at the center and blue at the edges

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

Many overlapping ring patterns in blue with gold peaks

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

A maze flooded by blue wavefronts from a gold center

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

A web of fine blue roads with a few gold highways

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

The same flat rings both times, seen from just above the water. Only gravity changes.

Black hole idea: Mohammad Asghar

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

A branching power network, gold at the upper left and blue toward the right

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

[See what it solves](https://covalentnpu.com/applications) [See all results](https://covalentnpu.com/results) [Read the founder's story](https://covalentnpu.com/founder)
