<div align="center">

![NIT Trichy Logo](../National_Institute_of_Technology,_Tiruchirappalli.svg.png)

## National Institute of Technology, Tiruchirappalli
### Department of Computer Applications

---

# Software Requirements Specification (SRS)

## CodeClarity
### C Source Code Complexity Analyzer

---

**Course:** CA725 – Software Engineering  
**Program:** Master of Computer Applications (MCA '27)

---

**Submitted by:**  
**Priyansh Kumar Paswan**  
Roll Number: 205124071  
MCA '27

**Department of Computer Applications**  
**National Institute of Technology, Tiruchirappalli**

---

**Course Instructor:**  
**Dr. Ghanshyam S. Bopche**  
Assistant Professor  
Department of Computer Applications

---

**Date:** November 2025

---

**Project Role:** Individual Project  
Developer, Tester, and Documenter: Priyansh Kumar Paswan

</div>

<div style="page-break-after: always;"></div>

---

# Table of Contents

## 1. Introduction
- 1.1 Purpose
- 1.2 Scope
- 1.3 Problem Statement (Per Assignment)
- 1.4 Definitions, Acronyms, and Abbreviations
- 1.5 References
- 1.6 Overview

## 2. Overall Description
- 2.1 Product Perspective
- 2.2 Product Functions
- 2.3 User Classes and Characteristics
- 2.4 Operating Environment
- 2.5 Design and Implementation Constraints
- 2.6 Assumptions and Dependencies

## 3. External Interface Requirements
- 3.1 User Interfaces
- 3.2 Hardware Interfaces
- 3.3 Software Interfaces
- 3.4 Communication Interfaces

## 4. System Features
- 4.1 FR-1: Parse C Source Code
- 4.2 FR-2: Calculate Halstead Metrics (Dual Models)
- 4.3 FR-3: Compute Additional Metrics (LOC, Cyclomatic, Nesting, Coupling)
- 4.4 FR-4: Generate Line-by-Line Breakdown
- 4.5 FR-5: Display Distinct Token Sets
- 4.6 FR-6: Export CFG (DOT/JSON)
- 4.7 FR-7: Visualize Metrics (Charts)
- 4.8 FR-8: Export Analysis Data (CSV)

## 5. Nonfunctional Requirements (NFR)
- 5.1 Performance
- 5.2 Usability
- 5.3 Accuracy
- 5.4 Maintainability
- 5.5 Scalability
- 5.6 Portability

## 6. Other Requirements

## 7. Implementation / Proof-of-Concept (PoC)

## 8. Usability Burden

## 9. System Models (Diagrams)
- 9.1 UML Diagrams
- 9.2 Data Flow Diagrams (DFD)

## 10. Traceability Matrix (Problem → Implementation)

## 11. Acceptance Criteria

## 12. Assumptions, Risks, and Limitations
- 12.1 Assumptions
- 12.2 Risks
- 12.3 Limitations

## 13. Declaration

## 14. Acknowledgments

## 15. References

## 16. Appendices
- A. Glossary
- B. Technical Environment & Test Evidence
- C. Application Screenshots (Figures C.1–C.10)
- D. Diagram Index
- E. Sample Code Listing

<div style="page-break-after: always;"></div>

---

# Software Requirements Specification (SRS)
## CodeClarity – C Source Code Complexity Analyzer

---

## Revision History

| Version | Date | Author | Changes |
|--------:|------|--------|---------|
| 1.0 | 2025-11-04 | Priyansh K. Paswan | Initial SRS based on implemented system |

---

## Abstract

CodeClarity is a web-based tool that analyzes C source code using Halstead complexity metrics, with two calculation models (syntactic and algorithmic), and provides additional software complexity measures such as Lines of Code (LOC), Cyclomatic Complexity with an internal CFG, Nesting Depth, and Function Coupling. The system produces visual analytics, line-by-line token analysis, and exportable artifacts to support software quality assessment and pedagogy.

---

## 1. Introduction

### Cover Page Imprints (for Printed Submission)
This project’s printed cover page should include the following details and omit the submission date as requested:

- Student Name: Priyansh Kumar Paswan
- Roll Number: 205124071
- Program & Batch: MCA ’27
- Department & Institute: Department of Computer Applications, National Institute of Technology, Tiruchirappalli
- Course: Software Engineering (CA725)
- Instructor: Dr. Ghanshyam S. Bopche, Assistant Professor
- University Logo: ./National_Institute_of_Technology,_Tiruchirappalli.svg.png
- Submission Date: Not printed on cover

### 1.1 Purpose
This document defines the requirements for CodeClarity to ensure a shared understanding between stakeholders (student, instructor) and to serve as the basis for validation, maintenance, and future enhancement.

### 1.2 Scope
- Input: ANSI C source code pasted into a web UI.
- Output: Halstead metrics (both models), additional metrics (LOC, Cyclomatic, Nesting, Coupling), line-by-line tokenization, distinct token tables, visualizations, and CFG exports (DOT/JSON).
- Users: Students, instructors, and developers exploring code complexity.

### 1.3 Problem Statement (Per Assignment)
Problem 17: Computation and Analysis of Code Complexity Metrics for C Source Programs.

Software complexity plays a crucial role in determining maintainability, reliability, testability, and performance. Measuring code complexity provides quantitative insight to identify potential problem areas for refactoring and QA. Widely recognized metrics include Lines of Code (LOC), Cyclomatic Complexity, Halstead Metrics, Nesting Depth, and Function Coupling.

Existing tools are often embedded within IDEs/commercial platforms and may not provide fine-grained breakdowns (function/file/project level) for C programs in an accessible, academic context. The goal of this project is to design and implement a system that parses given C code and computes relevant complexity metrics, generating a comprehensive report with visual/statistical summaries to aid interpretation and learning.

Problem 17: Computation and Analysis of Code Complexity Metrics for C
Source Programs
Problem Statement: Software complexity plays a crucial role in determining the
maintainability, reliability, testability, and performance of a program. In
particular, measuring code complexity provides developers and project
managers with quantitative insights into potential problem areas, enabling
better decisions in debugging, refactoring, and quality assurance. Several
established metrics such as Lines of Code (LOC), Cyclomatic Complexity,
Halstead Metrics, Nesting Depth, and Function Coupling are widely recognized
in software engineering as indicators of complexity and maintainability.
However, existing tools for computing code complexity metrics are often
integrated into large IDEs or commercial platforms, making them less accessible
for focused academic study or lightweight analysis. Furthermore, many do not
provide detailed breakdowns of complexity at different granularity levels
(function-level, file-level, or project-level) for C programs, which are still widely
used in systems programming, embedded development, and security-critical
applications.
The problem, therefore, is to design and implement a system that can parse
given C source code and compute relevant code complexity metrics. The system
should generate a comprehensive complexity report, highlight functions or
modules with high complexity, and provide visual or statistical summaries to aid
interpretation. Such a framework will support software quality assessment,
academic learning, and practical code optimization, while also serving as a
foundation for advanced applications such as fault prediction and automated
refactoring guidance.

### 1.4 Definitions, Acronyms, Abbreviations
- Halstead Metrics: A family of software metrics based on operators and operands.
- Syntactic Model: Inclusive counting of visible tokens.
- Algorithmic Model: Executable-only counting per PDF specification.
- LOC: Lines of Code; Cyclomatic: McCabe complexity; CFG: Control Flow Graph.

### 1.5 References
- Halstead, M.H. "Elements of Software Science" (1977).
- McCabe, T. "A Complexity Measure" (1976).
- Project documentation in repo: README.md, docs/*.md.

### 1.6 Overview
The remainder of this SRS covers the product perspective, functional and non-functional requirements, external interfaces, and design-level diagrams for traceability.

---

## 2. Overall Description

### 2.1 Product Perspective
CodeClarity is a standalone web application built with Next.js 15 (App Router) and TypeScript. No persistent database is used; analysis runs on the server side and returns results to the browser.

### 2.2 Product Functions
- Tokenize C code; classify tokens as operators/operands.
- Compute Halstead metrics for syntactic and algorithmic models.
- Compute LOC, Cyclomatic (with heuristic CFG), Nesting Depth, and Function Coupling.
- Provide line-by-line and distinct token views.
- Visualize metrics via charts; export CFG (DOT/JSON) and tables (CSV).

### 2.3 User Classes and Characteristics
- Student/Developer: Pastes code, selects method, inspects metrics.
- Instructor: Uses tool to verify understanding and evaluate complexity.

### 2.4 Operating Environment
- Browser (Chromium/Chrome/Edge/Firefox, recent versions).
- Next.js server (Node.js 18+; dev uses Turbopack).

### 2.5 Design and Implementation Constraints
- Simplified C parser/tokenizer; no full AST.
- No persistent storage; session-based transient data.
- Production build configured to ignore type/lint errors during builds (documented in next.config). Type checks are run separately.

### 2.6 Assumptions and Dependencies
- Input is valid C program text; exotic extensions may not be fully supported.
- Network connectivity for font/CDN (optional) and for deployment access.

---

## 3. External Interface Requirements

### 3.1 User Interfaces
- Single-page UI with:
  - Code input area with method selection (syntactic/algorithmic)
  - Metrics dashboard with cards and charts
  - Line-by-line table and distinct token tables with filters and exports
  - CFG section with DOT/JSON copy and download

### 3.2 Hardware Interfaces
- Standard user workstation with keyboard/mouse and display; no special hardware required.

### 3.3 Software Interfaces
- Next.js (App Router) and Server Actions
- Recharts for visualization
- shadcn/ui (Radix primitives + Tailwind)

### 3.4 Communication Interfaces
- HTTPS for deployed app; HTTP for local dev. No external APIs required for core analysis.

---

## 4. System Features (Functional Requirements)

Each feature includes a short contract and key FRs.

### 4.1 Code Input and Method Selection
- Inputs: code:string, method ∈ {syntactic, algorithmic}
- Outputs: AnalysisResult
- FR-1: The system shall accept multi-line C source input.
- FR-2: The system shall allow selecting exactly one calculation method.

### 4.2 Tokenization and Classification
- FR-3: The system shall extract tokens using a comprehensive C token regex.
- FR-4: The system shall classify tokens into operators/operands per selected model.

### 4.3 Halstead Metrics (Syntactic & Algorithmic)
- FR-5: The system shall compute n1, n2, N1, N2 for both models.
- FR-6: The system shall compute the 13 standard Halstead formula results.
- FR-7: The algorithmic model shall ignore comments, preprocessor directives, pure declarations, and function signatures; matched pairs counted as one ((), {}, []).

### 4.4 Additional Metrics
- FR-8: LOC shall classify lines into code, comment, blank, mixed; compute density.
- FR-9: Cyclomatic shall count decision points and produce M = edges − nodes + 2P.
- FR-10: A heuristic CFG shall be generated with DOT/JSON export.
- FR-11: Nesting analysis shall compute max/avg depth and distribution.
- FR-12: Function Coupling shall compute call counts, fan-out, and density.

### 4.5 Visualization & Exports
- FR-13: The system shall visualize metrics with charts and summary cards.
- FR-14: The system shall provide CSV export for token tables.
- FR-15: The system shall provide DOT/JSON exports for CFG artifacts.

---

## 5. Nonfunctional Requirements (NFR)

### 5.1 Performance
- NFR-1: For typical student programs (< 500 LOC), analysis should complete under 1s on modern hardware.

### 5.2 Reliability & Availability
- NFR-2: System should handle malformed inputs gracefully, returning error state without crash.

### 5.3 Usability
- NFR-3: Clear method toggle, responsive layout, accessible color contrast.

### 5.4 Security
- NFR-4: No persistence of code input; analysis is ephemeral. No third-party transmission of code.

### 5.5 Maintainability
- NFR-5: Core logic centralized in `src/lib/halstead.ts` with clear function boundaries and tests.

### 5.6 Portability
- NFR-6: Runs on any modern browser; Node.js 18+ for server.

---

## 6. Other Requirements
- Academic imprints and institutional branding on the cover page as per department guidelines.
- All diagrams supplied in SVG for high-quality print; screenshots at 300 DPI.

## 7. Implementation / Proof-of-Concept (PoC)
- Implemented as a Next.js 15 application with Server Actions.
- Core logic in `src/lib/halstead.ts` verified by automated tests:
  - Syntactic edge cases: 44/44 PASS
  - Algorithmic model: Matches PDF Table 2 (N1=42, N2=31)
  - Additional metrics: 6/6 PASS
- Production build passes; typecheck passes.

## 8. Usability Burden
- Minimal learning curve: single-form submission with clear toggles and charts.
- Accessible color contrast and responsive layout; chip-style tokens aid scanning.
- Copy/Download affordances reduce friction for documentation.

---

## 9. System Models (Diagrams)

### 6.1 DFD – Context (Level-0)
![DFD Context](./diagrams/img/dfd-context.svg)

### 6.2 DFD – Analyze (Level-1)
![DFD Level-1](./diagrams/img/dfd-level1-analyze.svg)

### 6.3 UML – Use Case
![UML Use Case](./diagrams/img/uml-usecase.svg)

### 6.4 UML – Sequence (Analyze Code)
![UML Sequence](./diagrams/img/uml-sequence-analyze.svg)

### 6.5 UML – Activity (Processing Pipeline)
![UML Activity](./diagrams/img/uml-activity-pipeline.svg)

### 6.6 UML – Component (Architecture)
![UML Component](./diagrams/img/uml-component.svg)

### 6.7 UML – Deployment (Runtime)
![UML Deployment](./diagrams/img/uml-deployment.svg)

---

## 10. Traceability Matrix (Problem → Implementation)

| Requirement | Implementation Artefact |
|-------------|-------------------------|
| Halstead tokenization/classification | `src/lib/halstead.ts` |
| Syntactic model rules | `inclusiveHalsteadAnalysis()` in `src/lib/halstead.ts` |
| Algorithmic model rules | `algorithmicHalsteadAnalysis()` in `src/lib/halstead.ts` |
| 13 Halstead formulas | `calculateHalsteadMetrics()` and helper functions |
| LOC metrics | `calculateLOC()` in `src/lib/halstead.ts` |
| Cyclomatic & CFG | `calculateCyclomaticComplexity()` + `buildCFG()` |
| Nesting depth | `calculateNestingDepth()` |
| Function coupling | `calculateFunctionCoupling()` |
| UI forms & toggles | `src/components/code-input.tsx` |
| Results & visuals | `src/components/report-display.tsx`, `src/components/additional-metrics.tsx` |
| Server Action | `src/app/actions/analyze.ts` |

---

## 11. Acceptance Criteria

- AC-1: For the provided PDF sort example, algorithmic counts match Table 2 (n1=12, n2=9, N1=42, N2=31).
- AC-2: Syntactic edge-case suite passes (44/44).
- AC-3: Additional metrics test suite passes for LOC, Cyclomatic+CFG, Nesting, Coupling.
- AC-4: Production build succeeds; no TypeScript errors.

---

## 12. Assumptions, Risks, and Limitations

- Simplified tokenizer may not capture obscure C constructs.
- CFG is heuristic and intended for educational visualization.
- Build ignores type/lint errors by configuration, but typecheck script is used during development.

---

## 13. Declaration

I, **Priyansh Kumar Paswan** (Roll No. 205124071), hereby declare that the project titled **"CodeClarity – C Source Code Complexity Analyzer"** submitted in partial fulfillment of the requirements for the course **CA725 – Software Engineering** is my original work. The content presented has been developed independently under the guidance of **Dr. Ghanshyam S. Bopche**, and all external sources, libraries, and references have been properly acknowledged. This work has not been submitted elsewhere for any other course or degree.

**Date**: November 4, 2025  
**Place**: National Institute of Technology, Tiruchirappalli

**Signature**: _________________________

---

## 14. Acknowledgments

I express my sincere gratitude to **Dr. Ghanshyam S. Bopche**, Assistant Professor, Department of Computer Applications, NIT Trichy, for his invaluable guidance, support, and expertise throughout this project. His insights into software engineering principles and complexity metrics were instrumental in shaping this work.

I also acknowledge the contributions of the open-source community, particularly the developers of Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui, whose tools enabled the rapid development of this application.

Special thanks to my peers in the MCA '27 batch for their constructive feedback during the testing phase.

---

## 15. References

1. **Halstead, M. H.** (1977). *Elements of Software Science*. Elsevier Science Inc., New York, NY, USA.

2. **McCabe, T. J.** (1976). "A Complexity Measure." *IEEE Transactions on Software Engineering*, vol. SE-2, no. 4, pp. 308-320.

3. **ISO/IEC 9899:2011** (2011). *Information technology – Programming languages – C (C11 Standard)*. International Organization for Standardization.

4. **Next.js Documentation** (2024). Vercel Inc. Available: https://nextjs.org/docs

5. **Tailwind CSS Documentation** (2024). Tailwind Labs. Available: https://tailwindcss.com/docs

6. **Standardized Rule Book for Halstead Metric Calculation in ANSI C** (2024). Academic reference for algorithmic model implementation.

---

## 16. Appendices

### A. Glossary
- Operator/Operand: Tokens per Halstead classification.
- Potential Vocabulary: Hypothetical minimal vocabulary (n1*, n2*).

### B. Technical Environment & Test Evidence

#### Development Environment
| Component | Version/Details |
|-----------|----------------|
| Operating System | macOS 15.x |
| Node.js | v24.10.0 |
| npm | 11.6.0 |
| Next.js | 15.x (with Turbopack) |
| React | 18.x |
| TypeScript | 5.x (strict mode) |
| Tailwind CSS | 3.x |
| shadcn/ui | Latest (Radix UI primitives) |
| Recharts | 2.x |

#### Test Suite Results
All automated tests pass successfully:

| Test Suite | Status | Coverage |
|------------|--------|----------|
| `test-edge-cases.js` (Syntactic Model) | ✅ PASS | 44/44 edge cases (100%) |
| `test-algorithmic-model.js` (PDF validation) | ✅ PASS | Matches PDF Table 2: N1=42, N2=31 |
| `test-additional-metrics.js` | ✅ PASS | 6/6 metrics (LOC, Cyclomatic, Nesting, Coupling) |
| `verify-formulas.js` | ✅ PASS | All 13 Halstead formulas validated |
| TypeScript Typecheck | ✅ PASS | Zero errors in strict mode |
| Production Build | ✅ SUCCESS | Build completes without errors |

For detailed verification documentation, see:
- `FORMULA_VERIFICATION.md` — Mathematical proof of all metric calculations
- `docs/test-results.md` — Comprehensive edge case analysis
- `METRICS_VERIFICATION.md` — Visual validation of metrics accuracy
- `IMPLEMENTATION_COMPLETE.md` — Feature completeness checklist

### C. Application Screenshots

The following screenshots demonstrate the full functionality of CodeClarity:

#### Figure C.1: Landing Page with Method Selection
![Home Screen](./screenshots/01-home-landing.png)
*Home screen displaying the CodeClarity branding, method selection toggle (Syntactic vs Algorithmic), and default bubble sort C code in the editor. The drag-and-drop file upload area is also visible above the code input.*

#### Figure C.2: Halstead Metrics Overview
![Metrics Charts](./screenshots/02-halstead-charts.png)
*Visual dashboard showing Key Complexity Metrics (Volume, Difficulty, Effort with log scale toggle), Operator vs. Operand pie chart, Code Density Flow area chart, and Metric Balance Radar chart normalized to 0-100 scale.*

#### Figure C.3: Base Counts Summary
![Base Counts](./screenshots/03-base-counts.png)
*Base operator and operand counts: n1 (Unique Ops), N1 (Total Ops), n2 (Unique Operands), N2 (Total Operands), and potential vocabulary counts (n1*, n2*) for single-occurrence tokens.*

#### Figure C.4: Calculated Halstead Metrics Grid
![Halstead Metrics](./screenshots/04-calculated-metrics.png)
*Comprehensive display of all 13 Halstead-derived metrics including Program Vocabulary (n), Program Length (N), Estimated Length (N̂), Volume (V), Difficulty (D), Effort (E), Time to Program (T), Delivered Bugs (B), Potential Volume (V*), Program Level (L'), Intelligence Content (I), Language Level (λ), and True Program Level (L). Each card shows the formula used.*

#### Figure C.5: Distinct Token Sets with Filters
![Token Tables](./screenshots/05-distinct-tokens.png)
*Four-panel view displaying Unique Operators (n1), Unique Operands (n2), Single-Occurrence Operators (n1*), and Single-Occurrence Operands (n2*) with search filters, copy buttons, and CSV download options.*

#### Figure C.6: Line-by-Line Breakdown Table
![Line Analysis](./screenshots/06-line-by-line.png)
*Detailed line-by-line analysis showing source code with operator and operand tokens highlighted as color-coded chips. Includes search filter and CSV export buttons. Demonstrates the sticky header with column sorting.*

#### Figure C.7: Additional Complexity Metrics - Lines of Code
![LOC Analysis](./screenshots/07-loc-metrics.png)
*Lines of Code (LOC) analysis with donut chart showing distribution of Code Lines (28), Comment Lines (1), and Blank Lines (4). Displays Total Lines (33), Code Lines (28), Comment Lines (1), Blank Lines (4), Mixed Lines (0), and Pure Code (28) with comment density percentage.*

#### Figure C.8: Cyclomatic Complexity Analysis
![Cyclomatic Complexity](./screenshots/08-cyclomatic.png)
*McCabe Cyclomatic Complexity visualization with radial gauge showing complexity of 5 (Low Risk). Includes Decision Points (4), Independent Paths (5), and Recommended Tests (5) with complexity guidelines chart.*

#### Figure C.9: Nesting Depth Analysis
![Nesting Depth](./screenshots/09-nesting-depth.png)
*Nesting Depth analysis displaying Maximum Depth (6), Average Depth (1.48), and Deeply Nested Blocks (0). Bar chart shows depth distribution across levels 0-4 with color coding (teal for acceptable, orange for complex). Includes maintainability best practice guidance.*

#### Figure C.10: Function Coupling Metrics
![Function Coupling](./screenshots/10-coupling.png)
*Function Coupling analysis showing Total Functions (3), Function Calls (5), Unique Calls (3), Average Coupling (1.67 calls/function), Max Coupling (3), and Coupling Density (1 ratio). Includes coupling comparison bar chart and function call graph showing relationships between swap(), bubbleSort(), and main(). Status indicator shows "Loose" coupling for good modularity.*

---

**Note**: All screenshots captured at production quality for print submission. Use the NIT Trichy logo on the cover page (file: `National_Institute_of_Technology,_Tiruchirappalli.svg.png`).### D. Diagram Index
- UML Diagrams index: see `docs/diagrams/uml.md` (images in `docs/diagrams/img/`)
- DFD Diagrams index: see `docs/diagrams/dfd.md` (images in `docs/diagrams/img/`)

### E. Sample Code Listing

The following C code (bubble sort implementation) was used as the reference example for all metrics calculations and screenshots throughout this document:

```c
// Example C code: Bubble Sort
#include <stdio.h>

void swap(int *xp, int *yp) {
    int temp = *xp;
    *xp = *yp;
    *yp = temp;
}

void bubbleSort(int arr[], int n) {
    int i, j;
    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
            }
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    bubbleSort(arr, n);
    printf("Sorted array: \n");
    int i;
    for (i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
    return 0;
}
```

**Complexity Summary for this code:**
- **Lines of Code**: 33 total (28 code, 1 comment, 4 blank)
- **Halstead Metrics** (Syntactic Model): n1=29, N1=155, n2=20, N2=64, Volume=1,229.62, Effort=57,054.44
- **Cyclomatic Complexity**: 5 (Low Risk)
- **Maximum Nesting Depth**: 6 levels
- **Function Coupling**: 3 functions, 5 calls (Loose coupling)

---

End of Document.
