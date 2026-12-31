Source: https://cleartag-qa.github.io/benchmark/

# 2026 Public-Sector Financial PDF Accessibility Benchmark: 54 Official Reports Across 27 Languages

> Empirical findings from inspecting 54 government and institutional fiscal PDFs (258 pages) across 27 languages plus 5 full multi-page public-sector remediations verified in `veraPDF`, Windows **PAC 2026 (26.1.4.0)**, and **Acrobat Reader + NVDA 2026.3.3**—built as a transparent QA reference for public-sector web agencies, **multilingual translation agencies (LSPs)**, and **annual/ESG financial report design studios**.

## Executive Summary (Answer-First)

Across five public-sector financial reports from the United States, United Kingdom, and Sweden—covering municipal budgets, community-college expenditure tables, and local-authority statements of accounts—the raw published PDFs averaged **2,994 `veraPDF` PDF/UA-1 failed checks per excerpt** (ranging from **1,122** on London Borough of Croydon's 3-page accounts to **9,733** on Sacramento County's 3-page budget). Every single failure was eliminated (`0` `veraPDF` PDF/UA-1 errors and `0.0000%` visual pixel shift at 150 DPI) through structured semantic tagging, explicit `/ID` and `/Headers` table-cell bindings, vector-chart `<Figure>` grouping, and footnote referencing.

In parallel, we inspected **54 official public-sector fiscal PDFs (258 pages) across 27 languages**—all 24 official European Union languages plus Mexican Spanish (`es-MX`), Simplified Chinese (`zh-Hans`), and Hong Kong Traditional Chinese (`zh-Hant-HK`)—and built 27 localized dual-table fiscal reference PDFs. After resolving three subtle layout patterns that trigger **PAC 2026's new AI-assisted visual check**, **27 out of 27 localized samples passed all four PAC 2026 tabs (`PDF/UA`, `WCAG`, `Quality`, `AI`) with 0 errors and 0 warnings**, backed by **690 silent NVDA reading-order samples**.

## 1. Five Full Multi-Page Remediation Benchmarks (US, UK & Sweden)

Each excerpt below was sourced from a live public government website, remediated without modifying a single visual pixel (`0.0000%` diff at 150 DPI), and re-verified byte-for-byte on a Windows desktop running **PAC 26.1.4.0** and **NVDA 2026.3.3**.

| Public Document | Framework & Locale | Pages | Raw `veraPDF` Failed Checks | Post-Fix `veraPDF` Errors | Visual Shift (150 DPI) | Desktop PAC 2026 & Disclosure |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Sacramento County Budget | US ADA Title II (`en-US`) | 3 | 9,733 | 0 | 0.0000% | PDF/UA 0/0, Quality 0/0; source brand contrast (186 WCAG) & 6 AI layout notices disclosed verbatim |
| Macomb Community College HEERF | US ADA Title II (`en-US`) | 3 | 1,465 | 0 | 0.0000% | **4/4 PAC 2026 tabs green** (0 errors, 0 warnings); 8.59:1 contrast PASS; 19 NVDA samples |
| New Lenox School District 122 Budget | US ADA Title II (`en-US`) | 1 | 1,183 | 0 | 0.0000% | PDF/UA 0/0, WCAG 0/0, Quality 0/0; 5 tables rebuilt; 6 AI layout notices disclosed |
| Kristianstads kommun Annual Report 2025 | Sweden EN 301 549 (`sv-SE`) | 3 | 1,468 | 0 | 0.0000% | **4/4 PAC 2026 tabs green**; 121 TH cells, 339 table numbers conserved; 19 NVDA samples |
| London Borough of Croydon Accounts 2025/26 | UK PSBAR 2018 (`en-GB`) | 3 | 1,122 | 0 | 0.0000% | PDF/UA 0/0, Quality 0/0, AI 0/0; 138 TH cells, 371 table numbers conserved; source contrast (759 WCAG) disclosed |

**Why contrast disclosures matter:** When an agency's public-sector client locks visual brand layout before publication, silently repainting brand colors breaks visual sign-off, while hiding contrast warnings breaks agency trust. ClearTag QA preserves original pixels (`0.0000%` diff) by default and logs exact WCAG 1.4 contrast findings transparently in both the QA certificate and HTML/Markdown sign-off evidence.

## 2. 54 Official Reports Across 27 Languages (258 Pages Inspected)

To verify multilingual tagging fidelity—including right-to-left punctuation boundaries, Nordic/Central-European diacritics (`åäö`, `čřšž`, `łńśźż`), Greek, Cyrillic, and CJK glyph encoding—we tested 54 official public-sector fiscal PDFs:

- **24 EU official languages (48 PDFs, 240 pages):** European Court of Auditors 2023 and 2024 annual agency reports across all 24 official EU languages (5 pages sampled per file, cross-checking agency budget totals, headcount tables, and cross-year figures).
- **Hong Kong Traditional & Simplified Chinese (4 PDFs, 12 pages):** HKSAR 2024/25 and 2025/26 Budget Appendices (operating accounts, pages 7–9) plus World Bank June and December 2025 China Economic Updates (3 pages each).
- **Mexican Spanish (2 PDFs, 6 pages):** INEGI state public-finance tables (pages 20–22) and quarterly GDP statistical bulletin (pages 1–3).

All 258 inspected pages passed Stage-1 cleanup and tagging with **0.0000% pixel drift and 100% extracted text preservation**, and all **27 localized dual-table reference PDFs** passed Windows PAC 26.1.4.0 with **0 errors and 0 warnings across all four tabs** plus **690 NVDA silent log samples**.

## 3. Three Real PAC 2026 Findings Agencies Miss in Automated Tools

Most teams only check `veraPDF` or older PAC 2024 rules and get surprised when a client opens the final PDF in **PAC 2026**. Our 27-language desktop verification uncovered three specific structural traps that fail PAC 2026's `Quality` and `AI-assisted check` tabs even when `PDF/UA-1` is already 0/0:

1. **Bold `<P>` masthead/footer lines flagged as missing headings (`AI` tab):** PAC 2026's visual AI model flags bold, isolated `<P>` labels in top/bottom banners as likely untagged `<H>` headings. Switching to authentic semantic hierarchy (`H1` document title → `H2` table & source headings → regular-weight `<P>` attribution, with zero fake `/Artifact` hiding) dropped AI warnings across our 27 localized samples from **43 warnings across 25 files down to 0/27**.
2. **Standalone `©` copyright lines misclassified as lists (`AI` tab):** A standalone paragraph starting with `©` visually resembles a bullet marker to visual-layout detectors, triggering false `<L>` list warnings. Merging attribution and copyright cleanly into one regular-weight source paragraph under a real `H2` heading eliminates the false list detection while improving screen-reader flow.
3. **Unlinked footnotes inside `<P>` (`Quality` tab):** Financial tables frequently carry footnotes (`*`, `1`, `2`). Placing `<Note>` directly inside `<P>` without a `<Lbl>` tag or an in-page `<Link>` / `<Reference>` triggers three separate PAC Quality warnings. Proper footnote tagging separates block `<Note>` elements with explicit `<Lbl>` labels and in-page references.

## 4. Real Automation vs. Human QA Turnaround Baseline (150-Page Reports)

Automated tagging accelerates structural scaffolding, but real agency-grade zero-error remediation still requires human verification of complex tables, reading order, footnotes, and alt text:

- **Measured automation throughput:** Full pipeline replay of 6 complex multi-page reports (15 pages including QA package generation) took **72.38 seconds** (~4.83 s/page); continuous 150-page French official report pre-check + Stage-1 tagging took **11.60 seconds**; Windows desktop PAC 2026 + NVDA verification averages **44.8 seconds per PDF file**.
- **Measured end-to-end delivery schedule for 150-page reports (including human table/footnote/alt-text QA and 2h final sign-off):**
  - **Text-heavy standard layouts:** 7–12 hours (**1–2 business days**)
  - **Mixed narrative, tables, and charts:** 14.5–27 hours (**2–4 business days**)
  - **Dense multi-level financial tables and footnotes:** 32–52 hours (**4–7 business days**; **4 business days** in rolling daily batches of ~35–40 pages/day with 24–48h advance slot reservation — ideal for **Q1–Q2 annual/ESG report sprints** and **multi-language LSP edition waves**)

## 5. How Agencies, LSPs & Reporting Studios Can Verify This Independently

Every sample PDF, the 1-page Rate Card, and the 7-page Standard SOW v2.0 (5,115 passed checks, 0 errors, 0 warnings in PAC 2026) are published openly on [cleartag-qa.github.io](https://cleartag-qa.github.io/). Download any file and test it directly in **PAC 2026**, **veraPDF**, or **NVDA**, read our dedicated playbooks for [LSP multilingual PDF/UA overflow](../guides/lsp-multilingual-pdf-ua-overflow/) and [Annual & ESG report design studios](../guides/annual-esg-report-design-agencies-pdf-ua/), or email two challenging pages from your next public or non-PII financial report to `harborline.desk@gmail.com` for a free 24-hour stress test.
