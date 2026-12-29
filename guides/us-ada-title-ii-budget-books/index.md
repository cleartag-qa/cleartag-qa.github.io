Source: https://cleartag-qa.github.io/guides/us-ada-title-ii-budget-books/

# US Municipal Budget Books & ACFRs Under ADA Title II (April 2027 & 2028 Deadlines): What Web Agencies Should Check First

> A clear, non-legal engineering guide for US civic, municipal, county, special-district, and higher-education web agencies navigating 28 CFR Part 35 and active public-sector PDF backlogs.

> **Agency-Only Note:** ClearTag QA (by Harborline Desk) works strictly behind the scenes under NDA for US web agencies, accessibility consultancies, and design studios. We do not pitch cities, counties, or universities directly.

## The Deadlines Driving Agency Demand Right Now

Under the US Department of Justice's **ADA Title II web and mobile accessibility rule (28 CFR Part 35)**—as updated by the DOJ's **April 20, 2026 Interim Final Rule** extending compliance timelines by one year—state and local public entities must bring active web content and active public PDFs into alignment with **WCAG 2.1 Level AA** on two staggered dates:

| Public Entity Tier | Statutory Compliance Date | Typical Clients Served by US Web Agencies |
| --- | --- | --- |
| **Tier 1 (Population ≥ 50,000)** | **April 26, 2027** | Mid-to-large cities, counties, state universities, community colleges, airport & transit authorities |
| **Tier 2 (Population < 50,000 & Special Districts)** | **April 26, 2028** | Small municipalities, boroughs, K–12 school districts, utility & water districts |

*(Note: This is practical project planning context, not legal advice. Your client's legal counsel determines statutory exemptions such as archived web content.)*

What matters for US Drupal, WordPress, and Webflow agencies is simple: **active current-year Budget Books, Adopted Budgets, Annual Comprehensive Financial Reports (ACFRs), Popular Annual Financial Reports (PAFRs), and Higher-Ed Course Catalogs are not "archived content."** Residents, journalists, and students actively use them today—so they sit right at the top of the remediation queue.

## Why US Budget Books & Higher-Ed PDFs Break Automated Scanners

Across US municipal and university financial PDFs we have benchmarked—including **Sacramento County budgets**, **Macomb Community College HEERF reports**, and **New Lenox School District 122 budget schedules** ([view verified public samples](../../benchmark/))—four recurring issues break screen readers and `veraPDF` / **PAC 2026**:

1. **Inconsistent column counts inside Excel-to-PDF budget tables**: Merged category rows and subtotal banners cause column drift, so a blind listener hears FY27 figures announced under FY25 headers.
2. **Untagged vector charts and budget pie/bar graphics**: Visual callouts either emit dozens of unlabeled vector fragments into the tag tree or vanish completely without concise, numeric alternative text.
3. **Missing font encoding (`ToUnicode`) and broken links/annotations**: Common in legacy municipal ERP exports, causing screen readers to skip characters or announce raw URLs with no link description.
4. **Heavy multi-hundred-page page counts right before board meetings**: A 250-page Adopted Budget Book or 900-page college catalog can stall a 15-person web agency for weeks if tagged by hand in Adobe Acrobat.

## How Small & Mid-Sized US Agencies Handle PDF Backlogs Profitably

Instead of absorbing 80 hours of tedious Acrobat tagging into a fixed-fee website redesign, high-margin US civic agencies split the workflow cleanly:

1. **Keep HTML in-house; scope PDFs as a separate line item.** Quote website templates and CMS migration cleanly, and price active financial PDFs transparently per page based on standard text vs. complex table/chart pages.
2. **Enforce a hard QA bar before client delivery:**
   - **0 errors** in `veraPDF` (PDF/UA-1) and **Windows PAC 2026** (`PDF/UA` tab, plus reviewed `WCAG`, `Quality`, and `AI` tabs).
   - **0.0000% visual layout change** at 150 DPI so finance directors never see shifted numbers or broken page breaks.
   - **100% table numeric conservation** and **NVDA** screen-reader verification on Windows.
   - **Strict no-PII boundary:** Process only public or pre-publication institutional documents (budgets, ACFRs, blank templates)—never filled resident forms or student/patient records.
3. **Deliver co-branded QA documentation:** Hand the city clerk or accessibility officer a clean ZIP containing the remediated PDF, a 1-page accessible QA Certificate (neutral or co-branded with your agency's logo), a SHA-256 manifest, and an offline reading-order preview.

## Overnight Turnaround While Your US Team Sleeps

Because Harborline Desk operates out of **Hong Kong (UTC+8)**, US East, Central, Mountain, and Pacific agencies get a natural overnight shift: send a locked budget PDF at 5:00 PM EST/PST and receive remediated, PAC 2026-verified deliverables the next US morning.

- **Try a Free 2-Page Stress Test ($0):** Email `harborline.desk@gmail.com` with the 2 ugliest table pages from a public municipal or college PDF—returned in 24 hours.
- **Inspect 3 Live US Financial Samples First:** Download our verified Sacramento County (`9,733 → 0` checks), Macomb HEERF (`1,465 → 0`, 4/4 PAC 2026 tabs green), and NLSD122 (`1,183 → 0`) samples at [cleartag-qa.github.io](../../).
- **Simple Public Pricing (via Contra Escrow):** `$150` Pilot Pack S (up to 15 pages, 24–48h) · `$295` Pilot Pack M (up to 35 pages, 48h) · Wholesale `$5/page` standard text / `$10–$12/page` complex tables & charts.

**Related Guides:** [How to Pass PAC 2026 on 200-Page Financial Tables](../financial-tables-pac-2026/) · [UK Council Accounts (PSBAR 2018)](../uk-council-accounts-psbar-2018/) · [European EN 301 549 & RGAA Reports](../eu-arsredovisning-rgaa-pdf-ua/)
