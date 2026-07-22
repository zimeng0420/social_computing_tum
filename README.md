# Social Computing Exam Q&A

A closed-book revision deck for the **Social Computing / Social Gaming** course
(**IN2241 / IN0040**, Prof. Dr. Georg Groh, TU München), built on an Astro +
Vue-islands framework. The exam tests **concept understanding** plus small
**hand-calculations** (network metrics, GMM/EM, Nash equilibria) — no code —
so the deck mixes concept cards with worked-calculation questions and full
reconstructions of three past papers.

Study model: **learn first, then reinforce through active output.** Read a
knowledge point's recap, then switch to **Test** mode and flashcards to recall
it yourself.

## Run locally
```
npm install
npm run dev      # http://localhost:4321/social_computing_tum
npm run build    # static site -> dist/
```

## Where the content lives
All questions are plain JSON in `data/`:
- `data/chapters.json` — course meta + chapter list (set `status: ready|soon`).
- `data/chNN_*.json` — one file per chapter: knowledge points + questions.

Question `type` is `open` | `mc`. Math uses `$...$` / `$$...$$` (KaTeX rendered
at build time). A card's `sources` cites either a real past exam
(`SS20` = Endterm 10 Aug 2020, `RT20` = Retake 5 Oct 2020, `ET21` = Endterm
23 Jul 2021 — e.g. `"RT20 P3.2"`) or the lecture topic it comes from (`Cent`,
`GT`, …). The Zod schema in `src/content.config.ts` validates every question at
build time — a malformed card fails the build.

## Chapters
1. Social & Mobile Context — 2. Social Games & Gamification — 3. Social Media &
Social Semantic Web — 4. SNA: Dense Subnetworks — 5. SNA: Centrality —
6. Metric Clustering & GMM — 7. SNA: Graph Clustering — 8. Complex Networks:
Properties & Models — 9. Social Relations in Time & Space — 10. Social Signal
Processing — 11. Game Theory Basics — plus **M1–M3**, the three past papers
reconstructed end-to-end with model solutions.

See `STUDY_PRIORITY.md` for the topic-priority tiers derived from the past exams.

## Exam profile (from the official fact sheet)
- Closed-book, **no calculators**, 90 minutes.
- ~25 equally-weighted 10-point questions (older format: 6 problems × 10 credits).
- Concept understanding + small calculations; **30–40 %** of questions come from
  the slide question-pool or slight variations of it.
- Game theory **from slide 63 onward is *not* examinable**; the probability
  mini-lecture is not examinable (but some probability is assumed for GMMs).

## Deploy (GitHub Pages)
`site` and `base` in `astro.config.mjs` are set to this repo. Push to `main`;
the workflow in `.github/workflows/deploy.yml` builds and publishes
automatically. In the repo: Settings → Pages → Source = GitHub Actions.

## Notes
- Progress (reviewed / wrong book / notes / spaced repetition) is saved in the
  browser's localStorage. Cloud sync is OFF (empty Firebase config in
  `src/lib/config.ts`).
- Content is generated from the lecture slides, exercises, and the three
  available past papers. Answers marked <span>AI-generated</span> are
  model-written practice, not from past exams. Always sanity-check against the
  official slides — spot a mistake? Open an issue.
