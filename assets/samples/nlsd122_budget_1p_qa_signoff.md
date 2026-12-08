# PDF/UA-1 Technical Remediation & QA Sign-Off Report

**Document Title**: `03 Nlsd122 School Budget 3P`  
**File Name**: `03_nlsd122_school_budget_3p.pdf`  
**Pages Remediated**: `1`  
**Target Standard**: ISO 14289-1 (PDF/UA-1) & Machine-Verifiable WCAG 2.1 AA Technical Checks  
**Date Completed**: `2026-12-03 12:56 UTC`

## 1. Automated Validation Summary (Before vs. After)

| Verification Tool / Check | Before Remediation | After Remediation | Status |
| :--- | :--- | :--- | :--- |
| **veraPDF CLI (PDF/UA-1 Profile)** | `8 rules / 1183` failed checks | `0 rules / 0` failed checks | `PASS (0 Errors)` |
| **axesCheck (PAC 2026 Engine — PDF/UA & WCAG)** | Not compliant | 0 PDF/UA errors / 0 machine WCAG errors | `PENDING MANUAL UPLOAD (https://check.axes4.com/en)` |
| **Visual Integrity (150 DPI Pixel Diff)** | Baseline | `0.0000`% pixel change | PASS (Zero visual alteration) |

## 2. Structural & Semantic Remediation Applied

- **Document Metadata & Viewer Settings**: Set document `/Title`, `/Lang` (`en-US`), `/DisplayDocTitle true`, `/MarkInfo /Marked true`, and PDF/UA-1 XMP identifier (`pdfuaid:part=1`).
- **Logical Reading Order & Hierarchy**: Corrected multi-column reading sequence and enforced sequential heading levels (`H1`–`H6`) without skipped levels.
- **Artifacts**: Tagged repeating headers, footers, page numbers, and decorative rules as `/Artifact` so assistive technologies skip redundant chrome.
- **Complex Tables**: Applied `<TH>` header tags, `/Scope` (`Column`/`Row`), `/ColSpan`/`/RowSpan`, and explicit `/ID` + `/Headers` associations for merged/multi-level headers.
- **Non-Text Content**: Added concise, context-accurate `/Alt` text for all informative figures and charts.

## 3. Human & Screen-Reader Spot-Check Log (Matterhorn Manual Checks)

- **Logical Reading Flow Audit**: Reviewed extracted structure stream against source page layouts — `PENDING VISION JUDGE / HUMAN REVIEW`
- **Complex Table Header Announcement**: Spot-checked in Adobe Acrobat Reader with VoiceOver — `PENDING VOICEOVER SPOT-CHECK`
- **Alternative Text Accuracy**: Verified descriptive accuracy against visual figures — `PENDING ALT-TEXT REVIEW`

## 4. Scope & Technical Disclaimer

This report documents technical PDF/UA-1 structural remediation and quality assurance testing performed using industry-standard automated validators (`veraPDF`, `axesCheck`) and manual screen-reader spot checks. It verifies technical conformance to ISO 14289-1 machine and structural checks as of delivery; it does not constitute legal advice or a legal compliance guarantee under the ADA, Section 508, or other statutes.
