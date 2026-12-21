# Work Log

> Every technical test Covalent has run, dated, with what it showed and its baseline.

Source: https://covalentnpu.com/worklog.html  
Publisher: Covalent (covalentnpu.com)

Engineering record

Three new model families for the NPU, and 34 dated technical results

Illustration: tiles working in parallel

**Real test** : ran on real data or real hardware. **Sim** : a bit-exact simulation of the chip, not timed on it. **Analogy** : an idea mapped onto data and tested statistically. Every speed or energy multiple names its baseline.

## Three Model Families

Covalent's own AI architectures, built for the NPU, measured on held-out benchmarks

Covalent designed three new families of language model for the NPU instead of the standard transformer: **lattice**  (one shared local rule repeated across tiles), **waves**  (ripple and ocean: changes spreading across tiles) and **spanner**  (several levels of reach at once). Each is a few hundred thousand weights. On the task they were built for, all three beat a same-size transformer and beat Qwen3 1.7B, a leading general open model with about 14,000 times more weights.

Held-out benchmark · 3,000 questions, 36 unseen wordings **90.7%**

Best family (waves) · lattice 85.1%, spanner 84.4% · same-size transformer 70.2%

Same chip, same questions · AMD NPU **85.8% vs 16.2%**

Lattice (121k weights, 2.0 ms a question) against Qwen3 1.7B (1.7B weights, 2,073 ms a question)

Public benchmark · WikiSQL dev-B, 4,209 held-out questions **60.0% vs 54.2%**

The three families together (trained on WikiSQL) against Qwen3 1.7B alone (four examples in its prompt), exact match · measured before the fixed-time run

Fair-play notes: every score names its test. Qwen3 1.7B was not trained on these tasks; it was given four worked examples and the allowed values in its prompt. Covalent's models are specialists trained on them (the WikiSQL figures on WikiSQL's training set). One question at a time the CPU is quicker than the NPU (1.4 ms against 2.0 ms). Next: the same comparison with one fixed time limit for every model, then the official WikiSQL test set.

## Three Model Families: Every Entry

Covalent's own NPU-native language models, newest first

- Dec 16

Tile language model, efficiency race and first public benchmark (real tests). Same weight budget (~130-170k weights): ripple **91.1%** , spanner 85.9%, NCA 85.1%, ocean v2 81.6%, transformer **34.0%**  on the sealed test. Shakespeare: NCA best score **2.226 bpc with 396k**  weights vs transformer 2.243 with 612k (one run each; NCA trains 3x longer). WikiSQL, first public benchmark: ripple **12.0%**  exact on test (oldest published system 48.3%); fault = picking the filter column (reach too short). Dev fix without retraining: **47.2%**  exact with a certify step (execution-guided, like HydraNet+EG). Final test run pending; energy per question not measured. Real test

In progress
- Dec 16

Tile language model, fair ranking (real test, cloud CPU): 3 seeds per block, scored on a sealed test of 3,000 questions in 36 never-seen wordings. Ripple **90.7%** ; NCA 85.1% with only **121k weights, 4 tiles** ; ocean v2 84.9%; spanner 84.4%; same-size transformer, best of 3 tunings, **70.2%** . Real test

Done
- Dec 16

Own tile language model runs on the NPU (real chip run, plugged in): **322 of 324**  operations ran on the NPU, **2.0 ms**  per question at full accuracy (CPU 1.4 ms, so not a speed win yet; energy not measured). On the same chip and questions, Qwen3 1.7B scored **8 of 40**  at 2,073 ms vs Covalent's **36 of 40**  (specialist vs general model with 4 examples). Round 2 cloud, unseen phrasings: ripple **96.4%** , spanner 94.8%, NCA 94.2%, ocean v2 84.3%; fairly tuned transformer 20.1%. Real test

In progress
- Dec 16

Covalent's own NPU-tile language model, round 1 (real test, cloud CPU, NPU arithmetic simulated): turns a plain-English question into an exact database query, built only from Covalent's blocks (lattice/NCA, ripple, spanner, rhombus, ocean). On 40 hand-written questions NCA, spanner and ripple get **39 of 40**  vs **15**  for a same-size transformer and **4**  for the rules engine. NCA uses **121k weights, 4 tiles** . Int8 loses nothing. Weak spot: new phrasings about 50%. Ocean v2 level with ripple in a 300-step test. Round 2, NPU run and WikiSQL next. Real test

In progress

## Power Grids

Hourly market clearing on published grids, real French demand

- Dec 14

NPU what-if screening: CPU baseline **0.15 ms per scenario**  on 9,241 buses (4 cloud cores). NPU estimate 0.03–0.07 ms, not yet run on the AMD Ryzen AI 300 hardware. Sim

In progress
- Dec 14

G4: more chip steps vs the CPU check. Ceiling **~2x**  over Covalent's CPU method; today's tile method is far from it. Sim

Done
- Dec 14

G1: L53 reproduced on the NPU (AC power). **2.3 / 4.6 / 13.8x**  vs cold HiGHS; slower on 2 of 3 grids vs hot HiGHS. Real test

Done
- Dec 14

Grid toolkit and demand library: **19 countries** , 2015–2020, ~5,300 weeks. Weekly France sweep waits for the AMD Ryzen AI 300 hardware on AC. Real test

In progress
- Dec 10

L58 strict certificate recheck: **all**  PGLib and French headlines stand. Real test

Done
- Dec 7

L57a–c unit commitment (plant on/off): cost ties HiGHS MIP; search not reproducible. **Parked** . Real test

Set aside
- Dec 7

L54 energy on real French demand: **5.6 / 7.6 / 19.7x**  less than HiGHS cold-started each hour. Real test

Done
- Dec 7

L53 real French demand 2019, 504 hours per grid: **4.0 / 6.9 / 18.4x**  faster vs cold HiGHS. 2 infeasible hours proven. Real test

Done
- Dec 7

L52 cold single run from launch: **1.75 / 2.46 / 7.9x**  faster than HiGHS solving each run from scratch. Real test

Done
- Dec 7

L49 9,241-bus energy on battery: **0.48 J vs 7.0 J**  per exact answer (14.7x less, vs cold HiGHS). Real test

Done
- Dec 6–7

L42–L51 tuning the 9,241-bus grid: **4.5x → 10.6x**  vs HiGHS 8 workers. Real test

Done
- Dec 6

L41 energy on battery, PGLib costs: **3.0x / 3.7x less energy** , 2.3x / 2.9x faster vs HiGHS 8 workers. Real test

Done
- Dec 6

L39–L40 first real-cost grid wins: **2.7x**  (1,354) and **3.0x**  (2,869) vs HiGHS 8 cores. Real test

Done
- Dec 6

L35–L38 real PEGASE grids exact on the chip; first slower, then **1.27x**  vs parallel HiGHS. Real test

Done
- Dec 6

L33–L34 big synthetic DC market proven exact: **1.6–3.5x**  vs HiGHS. Real test · synthetic data

Done
- Dec 6

Coupled electricity-market lattice on tiles: **18.5x less energy** , 8.7x faster than HiGHS on synthetic 16x16 markets (approximate prices, 99.9% within $0.50). Real test · synthetic data

Done

## Recheck

The Dec 14 audit of the grid and battery results

- Dec 14

R7 battery energy, NPU on battery, all four setups in one session. Chip pipeline draws the least power (**19–22 W** ) but hot HiGHS uses less total energy. Real test

Done
- Dec 14

R6 AMD Ryzen AI 300 hardware CPU confirmation: Covalent's CPU finish **0.14 / 0.83 / 0.86 s**  = tie / 2.5x / 3.1x faster than hot HiGHS, exact. Real test

Done
- Dec 14

R4 battery race: a batched CPU baseline reaches **4.88M/s**  vs NPU 4.25M/s, so the speed lead is near parity. Real test

Done
- Dec 14

R2 fairness finding: earlier baseline rebuilt HiGHS cold every hour. Hot-started HiGHS is **10–51x**  faster. Real test

Done
- Dec 14

R1 exactness stands: **1,512**  French hours match an independent model to 8+ digits. Real test

Done

## Battery Scheduling

Charge and discharge plans across price scenarios

- Dec 14

R4: against a batched CPU baseline the NPU speed lead is **~parity**  (4.25 vs 4.88M/s). Energy vs that baseline not yet measured. Real test

In progress
- Dec 6

L12 real CAISO prices, 7,630 days: NPU **2.81M/s**  vs numba 0.98M/s (2.9x), all exact. Real test

Done
- Dec 5

Battery race: **10,000 schedules in 2.35 ms**  on 32 tiles (4.25M/s), exact; 21x faster than NumPy. Real test · synthetic data

Done

## Early Tests

December 5: what the NPU is good at

- Dec 5

Maze race: learned 9K-parameter rule solved **100/100**  unseen mazes, but classical CPU search still uses about 6x less energy than the learned rule, after fixes. Real test

Done
- Dec 5

Test 7: NPU+GPU scheduled 71% faster but **73% more energy**  than NPU alone. A pure scheduler looks thin. Real test

Done
- Dec 5

Test 6 tile scaling: **430 GOPS → 14.8 TOPS**  from 1 to 32 tiles, near linear. Real test

Done
- Dec 5

Test 3 energy: NPU **0.39x**  the GPU's joules per correct answer (74 vs 192 J). Real test

Done
- Dec 5

Test 2: GPU wins short prompts (<1–2K tokens), NPU wins long ones (>2–4K). CPU never wins. Real test

Done
- Dec 5

Test 1: small LLM on the NPU **1.7x**  faster than CPU, CPU only 11% busy. Real test

Done
