# Fixing only the one wrong part of an answer lifts accuracy to 73.8% on a public benchmark

> Covalent traced where its wrong answers went wrong, found that most had a single wrong piece, and built a step that repairs just that piece. On 4,209 held-out questions from the WikiSQL public benchmark, exact answers rose from 65.7% to 73.8%.

Source: https://covalentnpu.com/story-2026-12-17-per-part-repair-public-benchmark.html  
Publisher: Covalent (covalentnpu.com)

[Headlines](https://covalentnpu.com/headlines.html)  › Thursday, December 17, 2026 › Real test · public benchmark

Real test · public benchmark

Covalent traced where its wrong answers went wrong, found that most had a single wrong piece, and built a step that repairs just that piece. On 4,209 held-out questions from the WikiSQL public benchmark, exact answers rose from 65.7% to 73.8%.

**Covalent**  · 1:34 PM ET, Thursday, December 17, 2026 (New York) · 2 min read

A new repair step lifted Covalent's model team to 73.8 percent exactly right queries on 4,209 questions from WikiSQL, a public benchmark kept out of all tuning, up from 65.7 percent for the team frozen the day before. Right answers rose from 74.1 to 83.2 percent.

The gain came from looking closely at mistakes. Of 436 wrong answers that had slipped past every check, 396 had exactly one wrong piece with everything else right. They passed the checks because the query was valid; it simply asked the wrong thing. The wrong piece was usually the calculation (count or sum, 178 cases) or the column to filter on (143).

## How the repair works

A database query is like a form with several boxes: which column to show, which calculation to run, which column to filter on and what value to look for. Before, the team scored each whole answer and kept or dropped it in one go. Now it scores every box on its own, and when one box looks weak it re-fills only that box, keeping the parts that were already right.

| Held-out WikiSQL questions (W-devB) | Exact | Right answer |
|---|---|---|
| Ripple alone | 47.4% | 57.1% |
| Qwen3 1.7B alone | 54.2% | 62.7% |
| Covalent's three models only, with repair | 60.0% | 70.7% |
| Previous team (frozen) | 65.7% | 74.1% |
| New: repair + Qwen on the hardest 70% | 73.8% | 83.2% |

## What caused the gain

Swapping just the one wrong part is the biggest single rule: switching it off costs 2.7 points. Learning which whole answer to trust when the models disagree does most of the rest. Giving the general model the same share of questions as the previous team still scores 72.4 percent, so the gain is not simply from leaning on it more.

On their own, without the general model, Covalent's three small models now get 60.0 percent exactly right, compared with 54.2 percent for Qwen3 1.7B alone. That holds on this task only, because Covalent's models were trained on WikiSQL's training questions and Qwen was not.

## Fixes and new mistakes

Every change was scored both ways. Of the 436 wrong answers that used to slip through, the repair fixed 136 and broke 43 that had been right. Across all questions it fixed 415 and broke 75, so it is a net gain of 340 answers, not a free one.

## How far the scores have come

| Step | Test | Exact |
|---|---|---|
| First try, Ripple alone | W-dev (WikiSQL dev) | 12.6% |
| Better read-out of the answer | W-dev | 27.7% |
| Checking names against the table | W-dev | 47.2% |
| Team of models, fixed time limit | W-devB (held out) | 65.7% |
| Per-part repair (before timed run) | W-devB (held out) | 73.8% |

W-dev is WikiSQL's full development set; W-devB is the half of it kept out of all tuning, so the last two rows are the fairer numbers.

## What is not proven yet

These scores used answers from the general model that were saved earlier, so they do not yet hold every model to the same time limit. A timed run is in progress and its numbers will replace these. After that comes one run on WikiSQL's official test set. For reference, the best published systems reach the high 80s on that test using models over a thousand times larger.

### Key numbers

Exact, new team (W-devB)

73.8%

Exact, previous team

65.7%

Covalent's models alone

60.0%

Qwen3 1.7B alone

54.2%

Wrong answers with one wrong piece

396 of 436

Net answers gained

+340

### Words used here

WikiSQL

A public benchmark of questions about real tables, used since 2017.

W-devB

4,209 WikiSQL questions kept out of all tuning.

Exact

The whole query matches the right one.

Right answer

The query returns the right result, even if written differently.

### How to read this

Real test: measured, not simulated. Every number names what it is compared against.

## More from this front page

- [← Back to Headlines](https://covalentnpu.com/headlines.html) All of Thursday, December 17, 2026
