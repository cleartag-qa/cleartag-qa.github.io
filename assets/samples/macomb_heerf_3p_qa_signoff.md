# PDF/UA-1 Technical Remediation & QA Sign-Off Report

**Document Title**: `02 Macomb College Table 3P`

**File Name**: `02_macomb_college_table_3p.pdf`

**Pages Remediated**: `3`

**Target Standard**: ISO 14289-1 (PDF/UA-1) & Machine-Verifiable WCAG 2.2 Technical Checks

**Date Completed**: `2026-12-08 13:40 UTC`

**Remediated SHA-256**: `8cc4d1755904cb67f953138178e684ccc40785be18ab49e741f13a880caac731`

## 1. Automated Validation Summary (Before vs. After)

| Verification Tool / Check | Before Remediation | After Remediation | Status |
| :--- | :--- | :--- | :--- |
| **veraPDF CLI (PDF/UA-1 Profile)** | `10 rules / 1465` failed checks | `0 rules / 0` failed checks | `PASS (0 Errors)` |
| **veraPDF CLI (WCAG 2.2 machine profile)** | See QA report | `0 rules / 0 checks` failed checks | `PASS` |
| **Structure** | — | Headings, table grid, links and Alt text | `PASS` |
| **Reading order** | — | Page sequence and marked-content mapping | `PASS` |
| **Visual Integrity (150 DPI Pixel Diff)** | Baseline | `0.0000`% pixel change | `PASS` |

## 2. Structural & Semantic Remediation Applied

- **Document Metadata & Viewer Settings**: Set document `/Title`, `/Lang` (`en-US`), `/DisplayDocTitle true`, `/MarkInfo /Marked true`, and PDF/UA-1 XMP identifier (`pdfuaid:part=1`).
- **Logical Reading Order & Hierarchy**: Corrected multi-column reading sequence and enforced sequential heading levels (`H1`–`H6`) without skipped levels.
- **Artifacts**: Tagged repeating headers, footers, page numbers, and decorative rules as `/Artifact` so assistive technologies skip redundant chrome.
- **Complex Tables**: Applied `<TH>` header tags, `/Scope` (`Column`/`Row`), `/ColSpan`/`/RowSpan`, and explicit `/ID` + `/Headers` associations for merged/multi-level headers.
- **Non-Text Content**: Added concise, context-accurate `/Alt` text for all informative figures and charts.

## 3. Human & Screen-Reader Spot-Check Log (Matterhorn Manual Checks)

- **Logical Reading Flow Audit**: Compare the structure stream against each page layout — `VISUAL PASS on all 3 pages. Reviewer Codex, 2026-12-08 13:42 UTC. Final controller review pending.`
- **Complex Table Header Announcement**: Check header announcement in Adobe Acrobat Reader with VoiceOver — `VISUAL PASS for tagged row and column alignment. Live VoiceOver verification pending.`
- **Alternative Text Accuracy**: Compare Alt text against each visual figure — `N/A. This excerpt has no tagged figures.`

## 4. Scope & Technical Disclaimer

This report records the automated veraPDF and local structure checks for the identified PDF. Manual visual and assistive-technology verification are recorded separately.
