# Box Set & Omnibus Publishing Guide

A beginner manual for indie authors publishing box sets and omnibus editions on Amazon KDP and other print-on-demand platforms. Covers ISBNs, combined metadata, print spine math, series ordering, and includes a printable checklist. Local-first: no accounts, no build step, no internet required.

Credit: Asdale Dynamics, LLC.

## What this guide contains

| Doc | What it covers |
|-----|----------------|
| `docs/isbns.md` | Why a box set needs its own ISBN, where to get ISBNs, worked example, assigning on KDP |
| `docs/metadata.md` | Combined copyright page template, metadata rules, retail-platform metadata |
| `docs/spine-math.md` | Spine width = total pages ÷ PPI, worked example, quick-reference table |
| `docs/series-order.md` | Ordering principles, volume numbering, where to display order info, common mistakes |
| `docs/checklist.md` | Printable check-off checklist with worked example |

The `site/` folder contains the same guide as static HTML files you can open directly in a browser.

## Usage

### Read the markdown docs

Open any doc directly:

```bash
cat docs/isbns.md
cat docs/metadata.md
cat docs/spine-math.md
cat docs/series-order.md
cat docs/checklist.md
```

### View the static HTML site

Open the site homepage in your browser:

```bash
# Linux
xdg-open site/index.html

# macOS
open site/index.html

# Windows
start site/index.html
```

Or just double-click `site/index.html`. Each HTML page links locally to the others, so the whole site works offline with no internet connection.

### Run the automated tests

```bash
npm test
```

This verifies that all docs exist, local links resolve, the word count passes 3000 words, and the README/LICENSE contain required credit lines.

## Requirements

- Node.js (to run the tests with `npm test`)
- A web browser (to view `site/index.html`)
- No accounts, no API keys, no internet connection required

## Credit

This guide is published by **Asdale Dynamics, LLC**. Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License. See `LICENSE`.
