# STEM AI for hard problems

> Why grid problems need a new solver, why the NPU and why now, the market, the business model and the team behind Covalent.

Source: https://covalentnpu.com/company  
Publisher: Covalent (covalentnpu.com)

Company

Starting with power grids, battery scheduling, outage screening and markets. Built on XUDA. XUDA is our proprietary software architecture for chips.

A maze, a wave and an averaging rule

## The Problem

Grids clear on solvers built for the CPU era

Operators re-clear thousands of linked local markets every 5 minutes, on a hard deadline. Data centers, batteries and renewables keep making the models bigger.

At stake

$80.5B in 2025

billed by PJM, the largest US grid operator, up 56% from $51.7B in 2024

Proof it pays

$122M a year

PJM's 2009 gains from better dispatch, 0.46% of its $26.55B billings

Where it runs

CPU solvers

the same maths runs supply chains, freight and auctions

Sources: Monitoring Analytics, 2025 State of the Market Report for PJM; FERC, PJM RTO Metrics (2009). PJM's figures, not Covalent results.

## Why Now

The chip shipped

Gartner expects half of all PCs sold to be AI PCs by 2028, each with an NPU (Gartner, Feb 2026).

The maths is ready

Accelerated optimization went mainstream in 2025, when NVIDIA open-sourced cuOpt. It all targets GPUs. The NPU is unclaimed.

The clock is tight

Grids must clear faster with more data every year; FERC held a July 2026 technical conference on market software.

## Market

Start with grid operators, inside a $250B yearly market

First buyers

$70M a year

175 large US buyers × a planned $400K fee: 7 grid operators and 168 investor-owned utilities

Where we can sell (SAM)

$41B a year

Energy management without buildings $36B, grid analytics $5B (Mordor Intelligence; Research and Markets)

Whole market (TAM)

$250B a year

Running AI, energy management, planning software, AI on devices, grid waste and grid analytics

## Business Model

One engine, three ways to sell it


### Covalent Grid

Certified clearing and dispatch for operators, utilities and traders; licence per grid model or desk


### Covalent Engine

Ripple and Certify as an SDK and API for problems shaped like grids; usage-based


### Silicon Partners

The optimization runtime for each vendor's NPU; per-device royalty, co-development

## Hard to Copy

CPU solvers

Gurobi, CPLEX, HiGHS

Exact; scaling has stalled

GPU solvers

NVIDIA cuOpt, cuPDLP

Fast on very large models; scarce, high power; approximate unless finished on CPU

Covalent on the NPU

In half of PCs sold by 2028 (Gartner forecast), servers next

Every answer certified; 19–22 W above idle vs HiGHS 28–37 W

What compounds: integer-exact tile kernels, the certificate pipeline, 28 measured techniques that carry to each new problem, and a provisional patent to be filed before the first paper.

## Team

One founder and a team of AI agents

Founder

Mohammad Asghar. Computer science and economics at Colgate University, on a full scholarship. Backend engineer on a payments team at Deutsche Bank. Strategy consultant at EY-Parthenon on energy, private equity and venture work. [Read the founder’s story](https://covalentnpu.com/founder) .

Location

New York City.

What the founder set

The tiles, parallel-workers, ripple and grids-as-markets ideas behind the engine, the bar for every test, and every decision that leaves the company.

AI team

13 named AI agents by function: engineering, research, investor relations, content, finance and operations. Two write every headline result independently, so it is checked twice.

First hires

NPU kernel engineers and optimization scientists, funded by this round.

[For Investors](https://covalentnpu.com/investors) [About Covalent](https://covalentnpu.com/about)
