# Box Set & Omnibus Publishing Guide

A beginner-friendly manual for indie authors publishing box sets and omnibus editions on Amazon KDP and other print-on-demand platforms. Covers ISBNs, combined metadata, print spine math, series ordering, and includes a printable checklist you can use right away.

**No accounts needed. No build step. No internet required.** Just open the files and start reading.

Credit: Asdale Dynamics, LLC.

---

## What's inside

This guide walks you through every step of turning multiple books into a single box set or omnibus edition:

| Guide | What you'll learn |
|-------|-------------------|
| **ISBNs** (`docs/isbns.md`) | Why a box set needs its own ISBN, where to get one (free or paid), a worked example, and how to enter it on KDP |
| **Combined Metadata** (`docs/metadata.md`) | How to write one copyright page for the whole set, list every included book with its ISBN, and fill in retail metadata |
| **Print Spine Math** (`docs/spine-math.md`) | The simple formula (total pages ÷ PPI) to calculate your spine width, with a worked example and quick-reference table |
| **Series Ordering** (`docs/series-order.md`) | How to order books so readers aren't confused, where to show volume numbers, and common mistakes to avoid |
| **Printable Checklist** (`docs/checklist.md`) | A printable, check-off list covering planning through post-publish, with a complete worked example |

The `site/` folder contains the exact same guide as static HTML files — open `site/index.html` in any browser and navigate locally. No server, no internet, no JavaScript framework.

---

## Usage

### Read the Markdown guides

Open any file in the `docs/` folder. For example:

```bash
cat docs/isbns.md
cat docs/checklist.md
```

Or open them in your favorite text editor (VS Code, Notepad, etc.).

### Browse the HTML site (recommended)

Just double-click `site/index.html` — or run:

```bash
# Linux
xdg-open site/index.html

# macOS
open site/index.html

# Windows
start site/index.html
```

Click the links at the top of each page to move between guides. Everything works offline.

### Run the tests

If you have Node.js installed:

```bash
npm test
```

This checks that all guides exist, links work, word count is solid, and credit lines are in place. Runs in seconds, fully offline.

---

## What you need

- A web browser (for the HTML site) **or** a text editor (for Markdown)
- Node.js **only if** you want to run the test suite (`npm test`)
- No accounts, no API keys, no signup, no internet

---

## Worked example used throughout

All guides use the same concrete example so you can follow along:

> **Dylan Asdale** (founder of Asdale Dynamics, LLC) publishes *The Massive AI Manual: Box Set Volume 1* — collecting three 300-page books (*Tools*, *Agents*, *Local AI*) into one 907-page paperback.
>
> - **Omnibus ISBN:** 979-8-12345681-9
> - **Spine width:** 907 ÷ 444 = 2.043 inches (KDP white paper)
> - **Series:** The Massive AI Manual (Volume 4)
> - **Publisher:** Asdale Dynamics, LLC

You'll see this example in every guide, so the numbers always line up.

---

## Credit & license

Published by **Asdale Dynamics, LLC**.  
Copyright (c) 2026 Asdale Dynamics, LLC.  
Licensed under the MIT License — see `LICENSE`.

---

## About Asdale Dynamics, LLC

Founded by Dylan Asdale (registered nurse turned AI author, Indiana, October 2026). The press focuses on beginner-friendly AI education, practical author tools, and accessible life-admin helpers — all written in plain English, step by step, never condescending. Visit `dylanasdale.github.io` for more.
