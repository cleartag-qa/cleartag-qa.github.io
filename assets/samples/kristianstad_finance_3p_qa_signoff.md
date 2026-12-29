# PDF/UA-1 Technical Remediation & QA Sign-Off Report

**Document Title**: `Kristianstads kommun • Årsredovisning 2025 – räkenskaper och noter`

**File Name**: `kristianstad_finance_3p_remediated.pdf`

**Pages Remediated**: `3`

**Target Standard**: EU EN 301 549 (Ch. 10) / DOS-lagen · WCAG 2.2 AA & ISO 14289-1 (PDF/UA-1)

**Date Completed**: `2026-12-28 16:23 UTC`

**Remediated SHA-256**: `4274aaa6c038d9518a271bdbeffb0880bf6e1e077b56fb46889c96a4a3f09ff5`

## 1. Automated Validation Summary (Before vs. After)

| Verification Tool / Check | Before Remediation | After Remediation | Status |
| :--- | :--- | :--- | :--- |
| **veraPDF CLI (PDF/UA-1 Profile)** | `7 rules / 1468` failed checks | `0 rules / 0` failed checks | `PASS (0 Errors)` |
| **veraPDF CLI (WCAG 2.2 machine profile)** | See QA report | `0 rules / 0 checks` failed | `PASS` |
| **Structure** | — | Headings, table grid, links and Alt text | `PASS` |
| **Reading order** | — | Page sequence and marked-content mapping | `PASS` |
| **Visual Integrity (150 DPI Pixel Diff)** | Baseline | `0.0000`% pixel change | `PASS` |
| **Semantic HTML** | Native table regions | 339 numeric tokens | PASS |
| **Language and headers** | — | BCP-47, XMP, Unicode and IDs | PASS |

**Automated hard gates passed** · 10/10

## 2. Structural & Semantic Remediation Applied

- **Document Metadata & Viewer Settings**: Set document `/Title`, `/Lang` (`sv-SE`), `/DisplayDocTitle true`, `/MarkInfo /Marked true`, and PDF/UA-1 XMP identifier (`pdfuaid:part=1`).
- **Logical reading order** · Checked page sequence, content references and heading levels.
- **Artifacts** · Reading order excludes content tagged as decorative or repetitive.
- **Tables** · 3 tagged tables and 121 valid header cells. The audit checks header scope and explicit references across merged cells.
- **Figures** · 1 of 1 tagged figures has alternative text.

## 3. Human & Screen-Reader Spot-Check Log (Matterhorn Manual Checks)

- **Logical Reading Flow Audit**: Compare the structure stream against each page layout — `Model review PASS · 3/3 pages · 2026-12-28`
- **Complex Table Header Announcement**: Check header announcement in Adobe Acrobat Reader with VoiceOver — `Live VoiceOver check not performed`
- **Alternative Text Accuracy**: Compare Alt text against each visual figure — `Model review PASS · 3/3 pages · 2026-12-28`

## 4. Scope & Technical Disclaimer

This report records the automated veraPDF and local structure checks for the identified PDF. Manual visual and assistive-technology verification are recorded separately.

## Windows desktop checks

PAC 2026 · Pass. Errors / warnings · PDFUA 0/0 · WCAG 0/0 · QUALITY 0/0 · AI 0/0.

NVDA 2026.3.3 with Acrobat Reader · Silent log sample passed for a heading and document content. This sample does not verify every page or replace a human screen-reader review.
