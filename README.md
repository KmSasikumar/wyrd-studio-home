# Wyrd — Studio Home (Frontend Developer Intern assignment, Part 2)

**Five apps, one home.** One place for a creative studio's **Projects, Clients,
Finance, Hiring and Sales**, built on a small design system so every part feels
like the same product.

## Run it

No build step, no dependencies. Either open `index.html` in a browser, or serve
the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

It deploys as-is to GitHub Pages (or any static host): push this folder and
enable Pages on the branch root.

## What I built

- **Navigation without getting lost** — a persistent sidebar (Home, Before the
  client call, your five tools, Design system). Each tool shows how many items
  are waiting on us, so the nav itself answers "where am I needed?"
- **A persona switcher** ("I'm here as…") that trims the whole app to the tools
  a person actually uses. The **Editor** persona sees only **Projects +
  Clients** — Finance, Hiring and Sales disappear completely, and Home, search
  and the tool cards trim with them. Producer and Ops personas show other
  combinations; Studio lead sees everything.
- **Home — "What needs my attention today"** — one list across all five parts,
  with counts and filters. Built only from design-system components.
- **Before the client call** — the call is in 10 minutes (live countdown). One
  client page pulls from every part of the app: their project, invoice status,
  hiring tied to them, and the sales/renewal picture. Four sample clients can
  be switched in the brief selector.
- **Waiting on client vs waiting on us, everywhere** — this is the product's
  core rule, encoded in the design system: a **red tag means the ball is in
  our court**, an **amber tag means it's in the client's**. It appears on Home,
  every table, and the call screen splits open asks into two columns.
- **The last thing the client said, without scrolling** — on the call screen it
  is the first card under the banner, above the fold, quoted with when/where
  they said it.
- **Design system as its own page** — colours (click to copy hex), type scale,
  4pt spacing, and eight live components: button, input, table row, status
  tag, card, tabs, empty state and alert. Every control on that page works.
- Plus: light/dark theme (remembered), global search across your tools,
  filters on every list, a 60-second prep checklist, and a responsive layout
  for laptop and phone.

## Design decisions

- **Sample data is a fictional creative studio** (Lumen Skincare, Fern Hotels,
  Kite & Co., Atlas Fitness) because that's the world Wyrd's clients live in —
  launch films, invoices, colourists, retainer renewals. Every record carries
  a waiting-on state, since that was the brief's sharpest requirement.
- **Colour has a job.** Warm paper + ink + Wyrd orange for action; red/amber
  are reserved for the waiting rule so the meaning never dilutes. Georgia for
  headings gives the studio warmth; Inter/system sans keeps data legible.
- **Trim, don't grey out.** A persona that can't use Finance shouldn't see a
  locked Finance — hidden tools reduce anxiety and mis-clicks. Home re-counts
  itself for the persona, so "3 things waiting on us" is always *your* three.
- **Plain HTML/CSS/JS, no framework, no build.** For five screens and a design
  system, a framework would add weight without adding clarity; the component
  classes in `styles.css` *are* the system, and `app.js` composes screens from
  them. It also means the live link can never break on a build.

## Structure

```
index.html   shell: sidebar, persona switcher, topbar, search
styles.css   design tokens + the eight components + layout
app.js       sample data, the eight screens, all interactions
```

## AI-use disclosure

The brief said AI tools are welcome with disclosure, so, honestly: **I built
this with an AI assistant (Muse).** I used it to generate and iterate on the
HTML/CSS/JS, the sample studio data and this README, working from the brief's
requirements. The structure, the waiting-on-us/client rule, the persona
trimming approach and the final checks (clicking through every screen and
control locally, desktop and phone widths) were directed and verified by me,
and the commit history shows how the design evolved. Nothing here is copied
from another product; the sample clients and figures are invented.
