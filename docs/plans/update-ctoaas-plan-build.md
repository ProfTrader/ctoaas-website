---
name: Update CTOaaS plan build
overview: "Update the existing CTOaaS website plan document to lock in the build approach: 10-step implementation order, Next.js (App Router) for Vercel, shadcn/ui, and Claude-style frontend design."
todos: []
isProject: false
---

# Update CTOaaS Plan with Build Approach

## Goal

Add to the main CTOaaS website plan the agreed build approach so the plan is the single source of truth for implementation: **10-step order**, **Next.js + Vercel**, **shadcn**, and **Claude-style** frontend.

---

## 1. Update "At a glance" table

Add one row so the build approach is visible at a glance:

- **Key:** `**Build`**
- **Value:** Next.js (App Router), Tailwind, shadcn/ui, Claude-style frontend; deploy on Vercel. Build order: 10-step implementation (Section 12).

Insert after the "Reference sites" row in the table (around line 24).

---

## 2. Update Section 10 — Technical stack (website build)

Replace the current bullet list (lines 240–247) with a locked-in stack and a short frontend-design subsection.

**Stack (locked choices):**

- **Framework:** Next.js (App Router) — for SEO, RSC, and Vercel deployment.
- **Styling:** Tailwind CSS with design tokens (e.g. `--background`, `--foreground`, `--muted`, `--accent`).
- **Components:** shadcn/ui (Radix + Tailwind) — Button, Card, Tabs, Accordion, form primitives; add components as needed.
- **Content:** MDX or CMS (e.g. Sanity, Contentful) for Blog, FAQ, persona pages; can start with MDX/React.
- **Hosting:** Vercel (connect repo, env vars, deploy).
- **Forms/CTA:** Formspree, Loops, or backend for demo, "Tell your CTO," waitlist.

**New subsection under Section 10: "Frontend design (Claude + shadcn)"**

- Claude-style: clean layout, strong typography, generous whitespace, subtle borders/shadows, limited palette (neutral + one accent for CTAs).
- shadcn: use default or lightly themed components; align with design tokens for consistency.
- Typography: one clear sans (e.g. Geist or Inter); optional distinct heading font (e.g. Instrument Sans).
- Reference sites (Greptile, beehiiv, Fly.io) inform section structure and density; visual style stays Claude + shadcn.

---

## 3. Add project structure (under Section 10 or new 10a)

Add a short "Project structure" list so implementers know where files live:

- `app/layout.tsx` — root layout, fonts, theme, header, footer.
- `app/page.tsx` — Home (compose section components).
- `app/(marketing)/pricing/`, `marketplace/`, `solutions/`, `features/`, `integrations/`, etc.
- `components/ui/` — shadcn components.
- `components/sections/` (or `components/home/`) — Hero, TinkeringSection, FeaturePillars, DashboardShowcase, Testimonials, FAQ, etc.
- `content/` or `lib/copy.ts` — plan copy, personas, marketplace packages, FAQ.
- `tailwind.config.ts` — design tokens for Claude + shadcn look.

---

## 4. Update Section 12 — Implementation order

Preface the existing 10 steps with one sentence that ties build to the plan:

- **Lead-in:** "Build in this order. Use Next.js App Router, Tailwind, shadcn, and Claude-style design; deploy to Vercel."
- Keep the existing numbered list (1–10) unchanged; it already matches the desired build sequence.

---

## 5. Update Table of contents (if needed)

If a new subsection is added (e.g. "10a. Project structure" or "Frontend design" as a subheading), add a ToC entry so the document stays navigable.

---

## Summary of edits


| Location            | Change                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| At a glance table   | Add **Build** row (Next.js, shadcn, Claude-style, Vercel, 10-step).                                       |
| Section 10          | Replace stack bullets with locked choices; add "Frontend design (Claude + shadcn)" subsection.            |
| Section 10 (or 10a) | Add "Project structure" (app/, components/ui, components/sections, content or lib/copy, tailwind.config). |
| Section 12          | Add one-sentence lead-in: build order + Next.js, Tailwind, shadcn, Claude-style, Vercel.                  |
| ToC                 | Update if new numbered subsection or subheading is added.                                                 |


No changes to content sections 1–9 or 11; only build, stack, structure, and implementation wording are updated.
