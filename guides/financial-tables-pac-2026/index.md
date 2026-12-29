Source: https://cleartag-qa.github.io/guides/financial-tables-pac-2026/

# How Agencies Pass PAC 2026 on 200-Page Municipal Financial Tables (Without Breaking the Layout)

> A plain-English QA handbook for web agencies, accessibility auditors, and report studios. Learn the 6 failures that trip up real public-sector financial PDFs in Windows PAC 2026 and NVDA—and how to inspect any remediated PDF in 5 minutes before handing it to your client.

> **Agency-Only Note:** ClearTag QA (by Harborline Desk) works strictly behind the scenes under NDA for web agencies, accessibility consultancies, and design studios. We do not pitch end-clients.

## Why "Auto-Tag in Acrobat" Fails on Financial Reports

If your agency builds council, municipal, or university websites, you have probably seen this story before:

The website itself is clean, fast, and WCAG 2.2 AA compliant. Then, ten days before go-live, the finance department drops a 180-page **Statement of Accounts**, **Annual Comprehensive Financial Report (ACFR)**, **Årsredovisning**, or **Budget Primitif** into the CMS.

Someone runs Adobe Acrobat's auto-tagger, exports a green checkmark in Acrobat's built-in checker, and uploads it. A week later, an auditor runs **Windows PAC 2026** or opens the file in **NVDA**, and everything falls apart:

- A screen reader announces a row of numbers with no idea which year or fund each column belongs to.
- Running page headers and page numbers interrupt sentences mid-table.
- Footnotes sit disconnected at the bottom of the page with no link from the number that referenced them.
- Or worse, someone re-exported the file from Word or InDesign to "fix" the tags—and shifted the signed-off financial layout.

Why? Because **Adobe Acrobat's built-in checker is far looser than PAC 2026 (ISO 14289-1 / Matterhorn Protocol)**, and complex financial tables cannot be fixed reliably by one-click auto-tagging.

## The 6 Things That Actually Break in Financial PDFs

Across [54 official public-sector fiscal PDFs (258 pages across 27 languages)](../../benchmark/) and multi-page municipal audits we have inspected, the same six defects cause almost every real-world rejection:

### 1. Multi-Level Merged Headers Without Explicit `ID` / `Headers` Links

Financial tables almost always have stacked column headers—for example, **"2025/26 Actual"** sitting above **"General Fund"** and **"Capital"**, or a spanning section banner inside the table body.

Basic `Scope="Column"` works only on flat, single-row headers. On two-tier or three-tier financial headers, **PDF/UA-1 and PAC 2026 require explicit header cell IDs (`ID`) referenced by every data cell (`Headers`)**, plus accurate `RowSpan` and `ColSpan` counts so every row adds up to the exact same column grid.

### 2. Real Content Accidentally Hidden as `/Artifact`

To silence "untagged content" warnings quickly, sloppy workflows mark stray elements as decorative `/Artifact /Pagination` tags. If a rule is too broad, real footnotes, total rows, or bottom-of-page paragraphs quietly vanish from screen readers while remaining visible on screen.

A clean workflow verifies **100% text and numeric conservation**: every visible number in every financial table must still exist in the semantic tag tree in the exact reading order.

### 3. Broken Footnotes That Fail PAC 2026's Quality Tab

In **PAC 2026**, passing the `PDF/UA` tab alone is no longer enough—many European and UK auditors also check the **Quality** and **AI** tabs. Financial footnotes frequently trigger Quality warnings when:

- The footnote marker (`1`, `*`, `a`) is not wrapped in `<Lbl>`.
- The `<Note>` block is nested improperly inside a `<P>` paragraph instead of standing cleanly as a block note.
- Clicking or pressing Enter on the inline footnote reference does not navigate via an in-page `<Link>` to the matching footnote.

### 4. Visual Drift on Layout-Locked Reports

Finance teams and auditors sign off on exact page breaks, column alignments, and typography. Re-authoring a locked PDF through Word or Canva almost always introduces subtle font substitutions, wrapped columns, or misaligned decimal points.

Proper remediation edits only the **logical tag tree, metadata, bookmarks, and invisible semantic bindings**—leaving the visual appearance **0.0000% changed at 150 DPI pixel comparison**.

### 5. Wrong Document Language (`/Lang`) or Missing Font Character Maps

A Swedish `Årsredovisning` tagged as `en-US` makes NVDA pronounce Swedish financial terms in a mangled English accent. Similarly, legacy PDF generators often drop Unicode mappings (`ToUnicode` CMap), causing screen readers to speak gibberish or blank spaces when reading accented characters (`å`, `ä`, `ö`, `é`, `ç`) or currency symbols.

Every multilingual PDF must carry the exact BCP 47 `/Lang` code (for example `en-GB`, `en-US`, `sv-SE`, `fr-FR`) and clean Unicode text extraction before delivery.

### 6. Unexplained Source Brand Contrast Warnings

Sometimes a municipality's locked brand palette (light grey captions or pale blue table banners) triggers WCAG 1.4 contrast findings in PAC 2026. Changing the client's official brand colors without permission breaks brand guidelines; ignoring the warnings surprises the client later.

The right agency standard is **preserve pixels at 0.0000% change by default, and explicitly document any source-palette contrast findings in the QA handover certificate** so the client can decide whether to adjust colors in next year's design template.

## The 5-Minute Agency QA Checklist (Before Sending a PDF to Your Client)

You do not need to be a PDF internals engineer to verify whether an internal fix or a subcontractor's delivery is genuinely ready. Run these 10 checks in 5 minutes:

| # | Check | Tool | Pass Criteria |
| --- | --- | --- | --- |
| 1 | PDF/UA-1 machine validation | Windows PAC 2026 (`PDF/UA` tab) or `veraPDF` | **0 errors** (Matterhorn / ISO 14289-1) |
| 2 | WCAG machine checks | PAC 2026 (`WCAG` tab) | **0 structural errors** (any locked-color contrast items explicitly documented) |
| 3 | Quality & AI inspection | PAC 2026 (`Quality` & `AI` tabs) | Reviewed cleanly; footnotes have `<Lbl>`, `<Link>`, and clean block `<Note>` |
| 4 | Multi-level table grid | PAC 2026 Screen Reader Preview | Every row has consistent column count; merged headers match every `TD` cell |
| 5 | 100% numeric conservation | Copy-paste / tag extraction spot check | Every row total and currency value in the visual table appears in the tag tree |
| 6 | Running headers & footers | PAC 2026 Screen Reader Preview | Page numbers and running headers are marked `/Artifact` and never break sentences |
| 7 | Visual fidelity | Side-by-side overlay vs original PDF | **Zero pixel shift**—same page breaks, fonts, alignment, and chart graphics |
| 8 | Document metadata & `/Lang` | Acrobat Properties / PAC Metadata | Meaningful document title, `DisplayDocTitle = true`, exact BCP 47 `/Lang` |
| 9 | Bookmarks & headings | Navigation pane | Clean `H1 → H2 → H3` hierarchy (no skipped levels) matching PDF bookmarks |
| 10 | Real screen-reader spot check | Acrobat Reader + NVDA (Windows) | Headings, one dense financial table, and one footnote read cleanly in order |

> Want a copy-paste version for your team's Jira or client sign-off template? Grab our free CC0 trilingual checklist (English, Swedish, French) on GitHub: [cleartag-qa/public-sector-pdf-ua-checklist](https://github.com/cleartag-qa/public-sector-pdf-ua-checklist).

## What Agencies Should Never Send to an Outside Vendor

Before handing any PDF to a remediation partner, run one fast hygiene check:

- **Public or pre-publication institutional reports only:** Budgets, Statements of Accounts, Annual Reports, sustainability/ESG reports, and blank templates are safe for external remediation.
- **Keep personal PII strictly in-house:** Never email filled citizen applications, medical records, payroll files, or personal tax/bank records to an external remediation desk.

## Need a Quiet Behind-the-Scenes Overflow Partner?

If your team builds sites, runs accessibility audits, or designs annual reports—and would rather not burn senior hours hand-tagging 200-page financial tables—ClearTag QA operates strictly behind the scenes under your brand (neutral unbranded or co-branded with your agency logo, backed by NDA and Contra Escrow).

- **Test us on your hardest pages ($0):** Email `harborline.desk@gmail.com` with 2 complex pages from a public or non-PII financial report. We return the remediated PDF, PAC 2026 verification, and before/after reading-order comparison within 24 hours.
- **Inspect real verified samples first:** Download all 5 multi-page US/UK/Swedish financial samples and our [27-language benchmark](../../benchmark/) directly from [cleartag-qa.github.io](../../).
- **Transparent public pilots:** [Pilot Pack S ($150, up to 15 pages)](https://contra.com/s/sAOBvEoA-pdfua-1-remediation-pilot-pack-s-up-to-15-pages) · [Pilot Pack M ($295, up to 35 pages)](https://contra.com/s/kWPEcclg-pdfua-1-remediation-pilot-pack-m-up-to-35-pages) · Standard ongoing pages `$5/page`, complex table/chart pages `$10–$12/page`.

**Related Guides:** [UK Council Statements of Accounts (PSBAR 2018)](../uk-council-accounts-psbar-2018/) · [US Municipal Budget Books (ADA Title II)](../us-ada-title-ii-budget-books/) · [European Annual Reports (EN 301 549 & RGAA)](../eu-arsredovisning-rgaa-pdf-ua/)
