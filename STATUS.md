# STATUS

## What was built

A beginner manual for indie authors publishing box sets and omnibus editions on Amazon KDP and other print-on-demand platforms. Published by Asdale Dynamics, LLC. Local-first: no accounts, no API keys, no build step, no internet required.

### Files

- `idea.md` — idea validation (Problem / Who / Today / Alternatives / Why this wins / VERDICT: BUILD)
- `README.md` — warm, beginner-friendly overview with Usage section containing copy-paste commands for Markdown, HTML site, and tests
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — npm project with `npm test` script
- `test/index.test.js` — automated tests run with `node --test`
- `docs/isbns.md` — ISBNs for box sets: why a set needs its own ISBN, where to get ISBNs, worked example, KDP assignment
- `docs/metadata.md` — combined metadata: copyright page template, rules, retail metadata, worked example
- `docs/spine-math.md` — print spine math: spine width = total pages ÷ PPI, worked example, estimate table
- `docs/series-order.md` — series ordering: ordering principles, volume numbering, where to display order info, common mistakes
- `docs/checklist.md` — printable check-off checklist with worked example
- `site/index.html` — static HTML homepage linking to all pages
- `site/isbns.html`, `site/metadata.html`, `site/spine-math.html`, `site/series-order.html`, `site/checklist.html` — static HTML versions of each doc
- `site/shared.css` — shared stylesheet for the static site
- `STATUS.md` — this file

### Scope

Five docs totaling over 3000 words, with working local links between docs and from the HTML site. No stubs, TODOs, or placeholder content. A printable checklist with a worked example based on Dylan Asdale's *The Massive AI Manual: Box Set Volume 1* published by Asdale Dynamics, LLC.

## How to run it

### Read the docs

Open any markdown doc directly, for example:

```bash
cat docs/isbns.md
cat docs/checklist.md
```

### View the static HTML site

Open the homepage in a browser (double-click or run):

```bash
xdg-open site/index.html      # Linux
open site/index.html          # macOS
start site/index.html         # Windows
```

Every HTML page links locally to the others, so the site works fully offline.

### Run the tests

```bash
npm test
```

Requires Node.js. All tests pass offline; no network access needed.

## Verification results

`npm test` — 9 tests, 9 pass, 0 fail:

1. docs folder exists with markdown docs — pass
2. at least 3 real docs exist (5 found) — pass
3. docs contain 3000+ words total — pass
4. every doc links only to existing docs — pass
5. README has a Usage section with copy-paste commands — pass
6. README credits Asdale Dynamics, LLC — pass
7. LICENSE has exact copyright line — pass
8. site homepage exists with working local links — pass
9. no stubs, TODOs, or placeholders in docs — pass

No lint/typecheck tooling was configured for this documentation project; the test suite is the verification gate and it passes.

## Known gaps

- No automated spellcheck or prose linting; docs were reviewed manually.
- Spine math uses KDP approximate PPI values (444 white, 400 cream); always confirm PPI with your printer before finalizing cover files.
- ISBN pricing and agency details reflect the US market (Bowker) at time of writing; check your national ISBN agency for local pricing.
- The HTML site is static and not search-indexed; it is intended for local offline use.
- No CI/CD configuration (no `.github/workflows`), per project requirements.

## Credit

Published by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
