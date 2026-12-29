Source: https://cleartag-qa.github.io/guides/uk-council-accounts-psbar-2018/

# UK Council Statements of Accounts: A Plain-English PDF/UA-1 & PSBAR 2018 Handoff Guide for Agencies

> Written for LocalGov Drupal suppliers, UK public-sector digital agencies, PSBAR 2018 accessibility auditors, and report design studios. How to stop 150–250 page council financial PDFs from holding up your website launches and accessibility statements.

> **Agency-Only Note:** ClearTag QA (by Harborline Desk) works strictly behind the scenes under NDA for UK agencies, consultancies, and studios. We never pitch councils or end-clients directly.

## The LocalGov Drupal & PSBAR 2018 Bottleneck

UK local authorities and public bodies must meet the **Public Sector Bodies (Websites and Mobile Applications) Accessibility Regulations 2018 (PSBAR 2018)**, monitored against **WCAG 2.2 Level AA** (and EN 301 549 for non-web documents such as PDFs).

For UK web agencies—especially **LocalGov Drupal** certified suppliers—the HTML website is rarely the headache. You control the templates, components, and ARIA landmarks.

The real bottleneck arrives from the finance and governance teams:

- **Audited Statements of Accounts** (often 120–250 pages of Movement in Reserves Statements, Balance Sheets, Comprehensive Income and Expenditure Statements, and Pension Fund notes).
- **Medium-Term Financial Strategies & Budget Books**.
- **Auditor's Annual Reports & Annual Governance Statements**.

Finance teams cannot convert 200 pages of audited statutory accounts into HTML pages overnight without risking transcription errors—and the audited PDF must stay visually identical to the signed version approved by councillors and external auditors.

## What Typically Fails in UK Council Accounts PDFs

When UK councils export Statements of Accounts from accounting suites, Word, or InDesign, four patterns show up repeatedly in `veraPDF` and **Windows PAC 2026**:

1. **Multi-year spanning columns (`2024/25` vs `2025/26` over `Gross Expenditure`, `Gross Income`, `Net Expenditure`)**: Without explicit `ID`/`Headers` bindings, screen readers announce numbers without saying which fiscal year or column they belong to.
2. **Broken cross-page tables**: A single Balance Sheet or Note spans 3 to 6 pages, with repeated column headers left as ordinary text rows instead of properly scoped headers or clean table continuations.
3. **Unmarked running headers & page footers**: Council titles and page numbers (`Page 84 of 187`) interrupt mid-table reading unless tagged as `/Artifact /Pagination`.
4. **Missing UK English `/Lang` (`en-GB`), bookmarks, and chart alt text**: Missing document title metadata (`DisplayDocTitle`), flat heading hierarchies, and charts exported as untagged vector paths.

## A Practical Agency Handoff Playbook (HTML First, PDF/UA-1 Where PDF Is Mandatory)

The cleanest way for UK agencies and auditors to handle council PDFs without derailing sprint velocity:

1. **Triage early (30 days before audit/launch):** Separate short narrative policies (convert to accessible LocalGov Drupal HTML pages) from **statutory locked-layout financial PDFs** (keep as signed PDFs and remediate cleanly to PDF/UA-1 + WCAG 2.2 AA).
2. **Lock the final PDF before tagging:** Do not remediate draft Version 3 if finance is still editing figures. Wait for layout-locked sign-off, and reserve remediation capacity 24–48 hours in advance so turnaround starts immediately upon lock.
3. **Require 4-tab PAC 2026 verification + zero visual drift:** Ask any internal or white-label remediation workflow to verify:
   - `0` errors in **PAC 2026 `PDF/UA` tab** and `veraPDF` (`en-GB` language set).
   - `0.0000%` pixel change at 150 DPI so councillors' signed figures and page breaks stay untouched.
   - Transparent disclosure of any source brand color contrast items (WCAG 1.4) rather than secretly changing council brand colors.
   - **Acrobat Reader + NVDA** spot check across headings, a multi-level reserve table, and footnotes.
4. **Ship white-label QA evidence for the council's Accessibility Statement:** Include a 1-page accessible QA certificate, SHA-256 checksum manifest, and before/after reading-order proof under your agency's own branding.

## See a Real UK Council Sample Verified in PAC 2026

You can inspect our live, independently downloadable UK local authority sample—**London Borough of Croydon Accounts 2025/26 (3-page dense financial excerpt)**—on our [main showcase](../../) and [2026 benchmark](../../benchmark/):

- `veraPDF` failed checks reduced from **1,122 → 0**.
- **138 table header (`TH`) cells** properly bound and **371 table numbers 100% conserved**.
- **0.0000% visual shift** at 150 DPI, verified on Windows **PAC 2026 (`PDF/UA` 0/0, `Quality` 0/0, `AI` 0/0)** with original council brand color contrast transparently noted.

## Overnight Behind-the-Scenes Support for UK Agencies

Because Harborline Desk operates in **UTC+8 (Hong Kong)**, UK agencies can hand off a locked council PDF at 5:00 PM GMT and wake up to remediated pages and PAC 2026 QA evidence the next morning.

- **Free 2-Page Stress Test ($0):** Send the 2 hardest pages from a public council Statement of Accounts to `harborline.desk@gmail.com`—returned within 24 hours, zero obligation.
- **Pilot Packages (Contra Escrow, NDA-ready):** `$150` Pilot Pack S (up to 15 pages) · `$295` Pilot Pack M (up to 35 pages) · Ongoing wholesale `$5/page` standard / `$10–$12/page` complex tables & charts.

**Related Guides:** [How to Pass PAC 2026 on 200-Page Financial Tables](../financial-tables-pac-2026/) · [US ADA Title II Budget Books](../us-ada-title-ii-budget-books/) · [European EN 301 549 & RGAA Reports](../eu-arsredovisning-rgaa-pdf-ua/)
