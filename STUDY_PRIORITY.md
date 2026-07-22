# Social Computing — Exam Topic Priority

> Basis: the three past papers (Endterm SS2020, Retake 2020, Endterm SS2021) +
> the official fact sheet + the lecture slides. Groh's exam is **concept-first
> with small hand-calculations, no code, no calculators**.

## 1. What the past exams tell us about question style

Every paper is 6 problems × 10 credits, and the problems map 1:1 onto the
lecture decks. The recurring **question forms** — practice recognising them:

| Form | Example from the papers |
|---|---|
| "Define **X** in your own words" (not just listing slide terms) | Social Context (SS20 P1.2); short-/ultra-short-term social context (RT20 P1.2) |
| "Explain this **formula** / each term / the intuition" | PageRank (RT20 P3.1); random-walk centrality (RT20 P3.2); Modularity (SS20 P4.1); GMM responsibilities (all papers) |
| Scenario / application ("you are an expert at company X…") | dating app contexts (RT20 P1.3); Twitter conspiracy detection (RT20 P2.3); Corona app (SS20 P5.2); Opera Ball (ET21 P5.2) |
| "Give **one pro** and **one counter** argument" | betweenness Z-variant (RT20 P3.3); dense-subnet models (RT20 P2.3) |
| "Why is this **problematic** / why does it make **intuitive sense**" | Poisson clustering coeff (RT20 P5.1, ET21 P5.1); GMM solutions (ET21 P4.3/4.4) |
| Compare two concepts | minimax vs minisum centrality (SS20 P3.1); crisp vs fuzzy clustering (RT20 P4.2) |
| Small **computation**, shown step by step | Nash via iterated dominance (RT20/SS20 P6.2); mixed Nash indifference (RT20/SS20 P6.3); Cournot (ET21 P6.2); maximal 2-cliques (ET21 P2.2) |

**Key rule from the fact sheet:** 30–40 % of questions are lifted from the slide
question-pool or are slight variations — so re-doing the past-paper questions
(chapters M1–M3) is the single highest-yield activity.

## 2. Priority tiers

### ★★★ Tier 1 — appears in every paper, must be automatic
1. **Game theory calculations** — pure Nash by iterated strict dominance; mixed
   Nash by the indifference condition; Cournot best-response. *A game-theory
   computation is on every single paper.* → `ch11`
2. **Centrality formulas** — degree/closeness, shortest-path betweenness + its
   variants, PageRank (d≈1 and Jacobi power iteration), random-walk centrality,
   max-flow/vitality betweenness; minimax vs minisum. → `ch05`
3. **GMM responsibilities & EM** — Bayes derivation of γ(z_nk), why no closed
   form (circular dependency), EM as the fix; crisp vs fuzzy. → `ch06`
4. **Modularity & graph clustering** — Q = Σ(e_ii − a_i²), agglomerative vs
   splitting, performance measure. → `ch07`

### ★★ Tier 2 — high frequency
5. **Complex-network models** — Poisson random graph (clustering coeff O(1/n),
   small-world argument & its flaws), Watts-Strogatz, preferential
   attachment/Price, assortativity (Pearson ρ). → `ch08`
6. **Kleinberg model** — P(j) ∝ r(i,j)^−α, the technical role of α, adapting the
   routing distance to interests/text. → `ch09`
7. **Dense subnetworks** — cliques, n-cliques (worked distance computation),
   k-cores, NP-completeness intuition, model choice. → `ch04`
8. **Social & mobile context** — the context taxonomy and applying it to an
   app/game design brief (the standard P1). → `ch01`

### ★ Tier 3 — know it, usually one sub-question
9. **Social Signal Processing** — sensors, interaction geometry / F-formations,
   distinguishing real interaction from co-presence, ground truth. → `ch10`
10. **Social media & semantic web** — communication axes, RDF vs RDFS/OWL (Java
    analogy), trust. → `ch03`
11. **Social games** — game mechanics (general → social), gamification, Flow. → `ch02`

## 3. How to use this site (matches "learn first, then active output")

1. **Learn:** open a chapter, read each knowledge point's *recap*.
2. **Active output:** switch to **Test** mode (top-right) so answers are hidden,
   and force yourself to write/say the answer before revealing it. Short-answer
   matching and number-checked calculations tell you if you were right.
3. **Spaced repetition:** use **🃏 Flashcards** and the **Review** page; rate each
   card *Again / Hard / Good / Easy* and let the schedule resurface weak cards.
4. **Two weeks out:** do the three past papers (M1–M3) end-to-end, closed-book,
   in 60–90 min, then grade yourself against the model answers.
5. **Last days:** drill Tier 1 until the game-theory and centrality/GMM
   derivations are automatic — those are the guaranteed points.
