# The Idea

> The idea behind Covalent's AI models: work with what is near and let the answer spread. Ripple, Ocean, Lattice and Spanner, shown from one drop of water to a black hole.

Source: https://covalentnpu.com/idea  
Publisher: Covalent (covalentnpu.com)

Work with what is near, and let the answer spread. That is the idea behind Covalent's AI models, told here in pictures drawn from equations.

Blue and gold ripple rings bent up and over a black disc

A ripple around a black hole. The black hole is a comparison, not how the software works. Black hole idea: Mohammad Asghar

Where it starts

## Water drips into a pond. Nobody tells the far bank, yet the rings arrive.

The transformer, the standard design behind chat-style AI, compares every piece of a text with every other piece. Covalent's four designs, Ripple, Ocean, Lattice and Spanner, start from the pond instead. Each works mostly with what is near, one step after another, until the whole picture is there.

The NPU, the AI chip in new PCs, is built in much the same way: a sheet of small tiles that talk mostly to their neighbors.

Each design has its own scene below, and each scene has a picture. No picture is a photo or came from an image generator. Each one is drawn from math.

Rings spreading from one point, pale gold at the center and blue at the edges

Ripple

## The water stirs

The story begins with still water and one spot where it drips. A ring opens, and then another. No point of water sees the whole pond. Each feels only the points beside it, moves a little, and passes the movement on.

**Ripple**  reads a text this way. It passes information between nearby characters, instead of comparing every character with every other.

### How the picture comes about

Rings spreading from one drip on still water. It is drawn from math, not photographed.

Many overlapping ring patterns in blue with gold peaks

Ocean

## Then it rains

One drip is a tidy story, but a sentence has many letters. In **Ocean** , every letter is a raindrop, and the rings run into each other.

Where two crests meet, the water stands higher. Where a crest meets a trough, they cancel. The meaning is not in any single ring. It is in the pattern they make together.

### How the picture comes about

Many drips on the same water, and the pattern where their rings meet. It is drawn from math, not photographed.

A maze flooded by blue wavefronts from a gold center

Lattice

## The water meets a wall

Now the pond has walls. Water poured in at the gold spot feels its way along corridors, around corners and into every dead end. When it stops, every spot in the maze knows its shortest way back, and no spot ever saw the maze.

**Lattice**  is a sheet of graph paper on which every square follows the same small rule about its neighbors, again and again. It is the smallest of the four. It got 85% right on Covalent's own 3,000-question benchmark with about 121,000 weights, the numbers a model learns. The transformer it was compared with has about 599,000 and got 70%. [See the test](https://covalentnpu.com/story-2026-12-16-three-new-npu-architectures) .

### How the picture comes about

Water finding its way through a maze, gold where it started. It is drawn from math, not photographed.

A web of fine blue roads with a few gold highways

Spanner

## The long way round

Passing news from neighbor to neighbor has a price: far is slow. Countries solved this long ago with highways.

**Spanner**  is built in that spirit, like a subway map with express lines. It has mostly local stops, plus a few long shortcuts, so that words at opposite ends of a question can reach each other quickly.

### How the picture comes about

A web of small roads with a few golden highways. It is drawn from math, not photographed.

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

A ripple seen near a black hole, with gravity switched off and on. It is drawn from the known physics of light; a real black hole is ringed by hot gas, not water.

A branching power network, gold at the upper left and blue toward the right

Power grids

## Where the idea touches ground

The same thought runs through Covalent's work on power grids. Ask for more power at one point of a grid and the effect travels outward, strongest nearby.

Covalent's grid solver is separate software from the AI models. It lets prices ripple across the NPU's tiles in the same spirit, before an exact finish settles the answer. [See the grid results](https://covalentnpu.com/grids) .

### How the picture comes about

A public model of a power grid, gold where a change is felt most. It is drawn from math, and it is not a map.

## What is real, and what is drawn

The pictures are illustrations, drawn from math. None was computed on the NPU, and none measures speed, energy or accuracy. The scores for Lattice and in the table are real tests. The black hole is a comparison; Covalent's software does not use its physics.

[See all results](https://covalentnpu.com/results) [Read the founder's story](https://covalentnpu.com/founder)
