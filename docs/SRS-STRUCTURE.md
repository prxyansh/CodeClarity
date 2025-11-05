# SRS Document Structure (Aligned with Professor's Template)

## Main Sections (1-9)

1. **Introduction**
   - 1.1 Purpose
   - 1.2 Scope
   - 1.3 Problem Statement (Per Assignment)
   - 1.4 Definitions, Acronyms, Abbreviations
   - 1.5 References
   - 1.6 Overview

2. **Overall Description**
   - 2.1 Product Perspective
   - 2.2 Product Functions
   - 2.3 User Classes and Characteristics
   - 2.4 Operating Environment
   - 2.5 Design and Implementation Constraints
   - 2.6 Assumptions and Dependencies

3. **System Features and Requirements**
   - 3.1 Halstead Metrics Computation (Syntactic Model)
   - 3.2 Halstead Metrics Computation (Algorithmic Model)
   - 3.3 Lines of Code (LOC) Analysis
   - 3.4 Cyclomatic Complexity and Control Flow Graph (CFG)
   - 3.5 Nesting Depth Analysis
   - 3.6 Function Coupling Analysis
   - 3.7 Tokenization and Line-by-Line Breakdown
   - 3.8 Distinct Token Tables
   - 3.9 Visualization and Charts
   - 3.10 Export Capabilities

4. **External Interface Requirements**
   - 4.1 User Interfaces
   - 4.2 Hardware Interfaces
   - 4.3 Software Interfaces
   - 4.4 Communication Interfaces

5. **Non-Functional Requirements**
   - 5.1 Performance
   - 5.2 Reliability & Availability
   - 5.3 Usability
   - 5.4 Security
   - 5.5 Maintainability
   - 5.6 Portability

6. **Other Requirements**
   - 6.1 Documentation Requirements
   - 6.2 Code Quality Standards
   - 6.3 Legal and Compliance
   - 6.4 Deployment and Hosting (Optional)

7. **Implementation / Proof-of-Concept (PoC)**
   - 7.1 Technology Stack
   - 7.2 Core Implementation Details
   - 7.3 Build & Run Summary
   - 7.4 Evidence of Correctness
   - 7.5 Known Demo Limitations

8. **Usability Burden**
   - 8.1 Learning Curve
   - 8.2 Accessibility Features
   - 8.3 Feedback Mechanisms
   - 8.4 Efficiency Enhancements
   - 8.5 Help and Support

9. **Appendices**
   - A. Data Flow Diagrams (DFDs) and Use-Case Diagrams
   - B. Requirements Traceability Matrix
   - C. Acceptance Criteria and Test Evidence
   - D. Assumptions, Risks, and Limitations
   - E. Declaration and Sign-Off
   - F. Acknowledgments
   - G. References
   - H. Additional Materials
     - H.1 Glossary
     - H.2 Technical Environment & Test Evidence
     - H.3 Application Screenshots
     - H.4 Diagram Index
     - H.5 Sample Code Listing

## Changes Made

### From Original Structure:
- **Before**: 16 top-level sections (1-16)
- **After**: 9 top-level sections matching professor's template

### Key Restructuring:
1. **Section 3** (was "External Interface Requirements") → Now **Section 4**
2. **Section 4** (was "System Features") → Now **Section 3** (expanded with detailed FR breakdown)
3. **Sections 10-16** consolidated into **Section 9 Appendices** (subsections A-H)

### Content Enhancements:
- Section 3 now includes **detailed feature descriptions** with:
  - Description (what the feature does)
  - Functional Requirements (FR1.1, FR1.2, etc.)
  - Inputs (what goes in)
  - Outputs (what comes out)
- External Interface Requirements adapted from template examples (Windows GUI → Web UI)
- All supplementary materials moved to Appendices section

## Alignment with Template

✅ **Section 1**: Introduction - MATCHES
✅ **Section 2**: Overall Description - MATCHES
✅ **Section 3**: System Features and Requirements - MATCHES (expanded)
✅ **Section 4**: External Interface Requirements - MATCHES (adapted for web)
✅ **Section 5**: Non-Functional Requirements - MATCHES
✅ **Section 6**: Other Requirements - MATCHES
✅ **Section 7**: Implementation/PoC - MATCHES
✅ **Section 8**: Usability Burden - MATCHES
✅ **Section 9**: Appendices - MATCHES (with all extras)

## Files
- **Main Document**: `docs/SRS.md`
- **Backup (before restructure)**: `docs/SRS-before-restructure.md`
- **Generated PDF**: `docs/SRS.pdf` (2.4 MB)
