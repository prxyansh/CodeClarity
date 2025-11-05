# CodeClarity - Project Information

## Academic Details

**Project Title:** CodeClarity - C Source Code Complexity Analyzer

**Course Information:**
- **Course Code:** CA725
- **Course Name:** Software Engineering
- **Semester:** Odd Semester, 2024-25

**Institution:**
- **Name:** National Institute of Technology, Tiruchirappalli
- **Department:** Computer Applications
- **Program:** Master of Computer Applications (MCA)
- **Batch:** 2023-2027 (MCA '27)

**Developer:**
- **Name:** Priyansh Kumar Paswan
- **Roll Number:** 205124071
- **Email:** [optional]

**Instructor:**
- **Name:** Dr. Ghanshyam S. Bopche
- **Designation:** Assistant Professor
- **Department:** Department of Computer Applications

**Assets:**
- **University Logo Path:** ./National_Institute_of_Technology,_Tiruchirappalli.svg.png

**Date:** November 2025

---

## Problem Statement

**Problem 17:** Computation and Analysis of Code Complexity Metrics for C Source Programs

**Objective:** Develop a tool to:
- Parse C source code files
- Compute complexity metrics (Halstead, LOC, Cyclomatic, etc.)
- Generate visual summaries and statistical reports
- Provide quality assessment and optimization insights
- Create a standalone lightweight tool (no IDE integration required)

---

## Technology Stack

**Frontend Framework:**
- Next.js 15.3.3 (App Router)
- React 18
- TypeScript (Strict Mode)

**UI/Styling:**
- Tailwind CSS
- shadcn/ui components
- Recharts for data visualization
- Lucide React icons

**Development Tools:**
- Turbopack (Next.js dev server)
- ESLint + TypeScript compiler
- Node.js testing framework

**Deployment:**
- [To be added after deployment]

---

## Repository Structure

```
CodeClarity/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   ├── lib/              # Core algorithms (Halstead, LOC, etc.)
│   └── ai/               # Firebase Genkit integration
├── docs/                 # Documentation
├── tests/                # Test suites
└── public/               # Static assets
```

---

## Key Features

1. **Dual Halstead Methodologies:**
   - Syntactic Model (inclusive/professor's method)
   - Algorithmic Model (PDF specification/executable-only)

2. **13 Halstead Metrics:**
   - Vocabulary, Length, Volume, Difficulty, Effort
   - Time, Bugs, Potential Volume, Program Level
   - Intelligence Content, Language Level, True Program Level

3. **Additional Complexity Metrics:**
   - Lines of Code (LOC) with classification
   - Cyclomatic Complexity (McCabe) with CFG
   - Nesting Depth Analysis
   - Function Coupling Metrics

4. **Visual Analytics:**
   - Interactive charts and graphs
   - Line-by-line token analysis
   - Distinct token sets with filters
   - Export capabilities (CSV, DOT, JSON)

---

## Documentation

- **README.md** - Project overview and setup instructions
- **PROJECT_ASSESSMENT.md** - Requirement fulfillment analysis
- **IMPLEMENTATION_COMPLETE.md** - Implementation details
- **FORMULA_VERIFICATION.md** - Mathematical validation
- **docs/syntactic-model.md** - Syntactic methodology specification
- **docs/algorithmic-model.md** - Algorithmic methodology specification
- **docs/additional-metrics.md** - LOC, Cyclomatic, Nesting, Coupling specs
- **docs/test-results.md** - Comprehensive test coverage
 - **docs/diagrams/uml.md** - UML diagrams (Use Case, Sequence, Activity, Component, Deployment)
 - **docs/diagrams/dfd.md** - Data Flow Diagrams (Level-0 and Level-1)

---

## Testing & Validation

✅ **Syntactic Model:** 44/44 edge cases passed (100%)  
✅ **Algorithmic Model:** PDF validation passed (matches reference table)  
✅ **Additional Metrics:** 6/6 test scenarios passed (100%)  
✅ **Formula Verification:** All 13 formulas validated  
✅ **Production Build:** Success  
✅ **TypeScript:** No errors (strict mode)

---

## License & Usage

This project was developed as an academic assignment for CA725 - Software Engineering at NIT Trichy. 

**Academic Use:** Permitted for educational and reference purposes.  
**Attribution:** Please cite this project if used in academic work.

---

## Acknowledgments

- **Course Instructor:** [To be added in final report]
- **Institution:** National Institute of Technology, Tiruchirappalli
- **References:** 
  - Halstead's Software Science (1977)
  - McCabe's Cyclomatic Complexity (1976)
  - IEEE Standard for Software Complexity Metrics

---

**Last Updated:** November 2025  
**Status:** Ready for Deployment & Submission
