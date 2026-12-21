# Investors

> Covalent is raising a $10M pre-seed to take Ripple and Certify from AI PCs to grid operators: the deck, use of funds by line item and milestones.

Source: https://covalentnpu.com/investors.html  
Publisher: Covalent (covalentnpu.com)

The ask

A $10M pre-seed to take Ripple and Certify from AI PCs to grid operators

Illustration: tiles working in parallel

## Investor Presentation

The latest deck, free to read and download

[ Cover slide of the Covalent pre-seed deck: the AI chip in every new PC, turned into an exact solver for power grids and markets ](https://covalentnpu.com/deck.pdf)

Pre-seed · December 2026

### Covalent pre-seed deck: the five-layer cake

PDF · 23 slides · 346 KB · Updated December 2026

The full case in one file: the problem, the engine, measured results with every baseline named, the market and the $10M plan.

[View presentation](https://covalentnpu.com/deck.pdf) [Download PDF](https://covalentnpu.com/deck.pdf)

[**Latest headlines** Each day's results, newest first](https://covalentnpu.com/headlines.html)  [**Results** Every measured test, with its baseline](https://covalentnpu.com/results.html)  [**Data room** Shared on request, as one folder](https://covalentnpu.com/data-room.html)  [**Investor contact** masghar@alumni.colgate.edu](mailto:masghar@alumni.colgate.edu)

## The Round

Use of funds is a proposal, built from line items (quantity × unit cost). Two thirds goes to technology and pilots, one quarter to people.

Owned entirely by the founder today; not yet incorporated. Contact: masghar@alumni.colgate.edu.

Pre-seed **$10M**

About $360K a month for 27 months

## Use of Funds

The $10M case, by line item

Compute

$1.62M

Devices

$0.20M

Chip vendor programmes

$0.90M, three vendors

Contractors

$1.08M

Outside reruns and benchmarks

$0.50M

Data

$0.70M

AI agent fleet

$0.41M

Pilots

$1.20M

Founder and 4 engineers

$2.40M

Patent and legal

$0.50M

Operations and reserve

$0.50M

## What the Money Does

Plan, not done


### 0–6 Months

Outside rerun on more devices; patent and paper; 3 grid design partners; outage screening at operator scale


### 6–18 Months

Operator-size models on server NPUs; paid Covalent Grid pilots; engine SDK beta with silicon partners


### 18–27 Months

A second application line; recurring revenue across grid and planning; Series A

## How Every Test Runs

Fair baseline

HiGHS, the leading open solver

Every tuning fix goes to it too

Best worker count, warmed up, 3 repeats

Since Dec 14 also HiGHS reusing the last hour's answer

Real data

PGLib benchmark grids up to 9,241 buses

French hourly demand, 2019 (ENTSO-E)

7,630 days of real CAISO prices for batteries

Every answer certified or proven infeasible

Reproducible

Frozen code snapshot per result

Build-to-spec and build-to-print write-ups

A replay trace for every chip run

Open next: outside rerun on more devices

## What Hasn't Worked Yet

Stronger grid baseline

Against HiGHS reusing the previous hour's answer, the NPU route is slower on most grids and uses more energy; the chained exact finish, the CPU half of the method, beats it 2.5–3.1x. Next: carry the previous hour into the NPU stage.

Daily plant scheduling

Same cost as the HiGHS MIP; a 2x speed claim was withdrawn after re-timing on a quiet machine. Parity, not a win.

Outside reproduction

Every number so far is measured in-house on the NPU of an AI PC. Next: an outside rerun on more devices, Gurobi and GPU solvers as baselines.

Grid model

Linear (DC) power flow, the industry standard for pricing, without full AC flow.

## Proof of Work

Tests

90+ numbered tests

Every failure logged with its lesson

Techniques

28 measured techniques

Plus every dead end

Data room on request

masghar@alumni.colgate.edu

Recipe and replays after NDA and patent filing

[See the Results](https://covalentnpu.com/results.html)
