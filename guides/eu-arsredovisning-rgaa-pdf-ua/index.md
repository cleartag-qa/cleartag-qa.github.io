Source: https://cleartag-qa.github.io/guides/eu-arsredovisning-rgaa-pdf-ua/

# European Municipal Annual Reports & Budgets (EN 301 549, DOS-lagen & RGAA): Multilingual PDF/UA-1 QA Guide for Agencies

> A plain-English guide for Swedish Sitevision agencies, French RGAA consultancies, and European digital accessibility teams managing multilingual public-sector financial PDFs—from Swedish `Årsredovisningar` to French `Budgets Primitifs` across all 24 official EU languages.

> **Agency-Only Note:** ClearTag QA (by Harborline Desk) operates strictly behind the scenes under NDA for European agencies, accessibility consultancies, and report studios. We never pitch municipalities or end-clients directly.

## Why European Public-Sector PDFs Are Harder Than English-Only Files

Across the European Union, public-sector documents fall under **EN 301 549** and national implementations—including **Sweden's DOS-lagen (2018:1937)** supervised by DIGG, **France's RGAA 4.1.2** (Loi 2005-102 art. 47 & Décret 2019-768, tracking toward **EN 301 549 v4.1.1**), Germany's BITV 2.0 / BFSG, and the European Accessibility Act (EAA).

European web agencies and audit consultancies face two pain points every spring reporting season:

1. **Compressed annual reporting windows:** Municipalities (`kommuner`), regional councils, and public authorities publish dense 80–250 page **`Årsredovisningar`** (Sweden) and **`Budgets Primitifs` / `Comptes Administratifs`** (France) on fixed statutory calendars.
2. **Multilingual & script pitfalls that English-only vendors miss:**
   - **Wrong `/Lang` tag:** Leaving `en-US` on a Swedish (`sv-SE`), French (`fr-FR`), German (`de-DE`), or bilingual document breaks NVDA and JAWS pronunciation immediately.
   - **Diacritics & special characters (`å`, `ä`, `ö`, `é`, `è`, `ê`, `ç`, `œ`, `€`, non-breaking thousand spaces):** Exported InDesign or financial-suite PDFs frequently drop `ToUnicode` glyph mappings, turning European numbers and headings into garbled speech.
   - **European number formatting inside tables:** Space-separated thousands (`1 245 600 kr`) and comma decimals (`14,8 %`) get split across wrong columns by naive auto-taggers unless table cell bounds and `ID`/`Headers` references are explicitly verified.

## What European Auditors Actually Check in PAC 2026 & NVDA

Whether you audit for DIGG compliance in Sweden or deliver RGAA criteria in France, a truly compliant municipal PDF needs more than a green checkmark in Adobe Acrobat:

| Check Area | What Breaks Most Often | Clean Delivery Standard |
| --- | --- | --- |
| **Document & Span Language** | Missing or wrong BCP 47 `/Lang` on root document or English loanwords/headers | Exact root `/Lang` (`sv-SE`, `fr-FR`, etc.) verified in PAC Metadata & NVDA speech log |
| **Multi-Level Financial Tables** | Stacked year/budget headers lacking `ID` / `Headers`; split thousand-space numbers | Strict `TH`/`TD` grid consistency, explicit `Headers` references, **100% numeric conservation** |
| **Footnotes & Statutory Notes** | Footnote markers omitted from `<Lbl>`; `<Note>` trapped inside `<P>`; missing in-page `<Link>` | Clean `<Lbl>` + `<Link>` + block `<Note>` structure passing **PAC 2026 Quality tab** |
| **Running Headers & Footers** | Municipal titles / page numbers read aloud mid-table | Tagged cleanly as `/Artifact /Pagination` without hiding real bottom-of-page text |
| **Visual Fidelity** | Re-exporting from InDesign/Word alters signed layouts or decimal alignment | **0.0000% pixel shift** at 150 DPI pixel-diff verification |

## Verified Across All 24 Official EU Languages (27 Editions Total)

We did not guess whether multilingual PDF/UA-1 tagging holds up across European scripts. We tested **54 official public-sector fiscal PDFs (258 pages)** across **all 24 official EU languages** plus US/UK English, Mexican Spanish, Simplified Chinese, and Hong Kong Traditional Chinese—and verified **27 localized dual-table fiscal samples 27/27 green across all 4 Windows PAC 2026 tabs (`PDF/UA`, `WCAG`, `Quality`, `AI`)** plus **690 NVDA silent reading-order samples**.

- **Swedish live sample (`sv-SE`):** Inspect **Kristianstads kommun Annual Report 2025 (3 pages)**—`veraPDF` checks reduced **1,468 → 0**, **121 table header cells**, **339 table numbers 100% conserved**, **4/4 PAC 2026 tabs 0 errors / 0 warnings**, **0.0000% pixel shift**.
- **Browse all 27 language pages:** [cleartag-qa.github.io/languages/](../../languages/) · **Read the full 54-document empirical report:** [2026 Benchmark](../../benchmark/).

## Free Open-Source Trilingual QA Checklist (EN / SV / FR)

Copy our CC0-licensed checklist straight into your agency's Swedish, French, or English QA workflow: [github.com/cleartag-qa/public-sector-pdf-ua-checklist](https://github.com/cleartag-qa/public-sector-pdf-ua-checklist).

## Quiet Overnight Overflow for European Agencies & Consultancies

Keep your senior accessibility auditors and Sitevision/Drupal developers focused on high-margin strategy and web delivery while ClearTag QA handles heavy financial PDFs quietly under your brand (neutral unbranded or agency-logo co-branded, NDA-backed, strict non-PII scope, billed via Contra Escrow with SEPA support).

- **Free 2-Page Stress Test ($0):** Email `harborline.desk@gmail.com` with the 2 hardest pages from a public or non-PII `Årsredovisning` or `Budget Primitif`—returned within 24 hours so your auditors can test it directly in PAC 2026 and NVDA.
- **Public Pilot Packs:** `$150` Pilot Pack S (up to 15 pages, 24–48h) · `$295` Pilot Pack M (up to 35 pages, 48h) · Rolling daily batches for 150-page spring reports (4–7 business days with fixed quote locked upfront).

**Related Guides:** [How to Pass PAC 2026 on 200-Page Financial Tables](../financial-tables-pac-2026/) · [UK Council Accounts (PSBAR 2018)](../uk-council-accounts-psbar-2018/) · [US ADA Title II Budget Books](../us-ada-title-ii-budget-books/)
