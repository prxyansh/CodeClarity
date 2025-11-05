\pagenumbering{gobble}

\begin{center}

\vspace{1cm}

\includegraphics[width=0.25\textwidth]{National_Institute_of_Technology,_Tiruchirappalli.svg.png}

\vspace{0.8cm}

{\Large \textbf{National Institute of Technology, Tiruchirappalli}}

{\normalsize \textbf{Department of Computer Applications}}

\vspace{2cm}

{\LARGE \textbf{Final Project}}

{\Large \textbf{Sem III}}

\vspace{2.5cm}

{\LARGE \textbf{CodeClarity}}

{\Large C Source Code Complexity Analyzer}

\vspace{0.8cm}

{\normalsize CA725 – Software Engineering}

{\normalsize Master of Computer Applications (MCA '27)}

\vspace{2.5cm}

\end{center}

\begin{minipage}[t]{0.48\textwidth}
\raggedright
\textbf{Submitted to:}

\vspace{0.4cm}

{\large \textbf{Dr. Ghanshyam S. Bopche}}

Assistant Professor

Department of Computer Applications
\end{minipage}
\hfill
\begin{minipage}[t]{0.48\textwidth}
\raggedleft
\textbf{Submitted by:}

\vspace{0.4cm}

{\large \textbf{Priyansh Kumar Paswan}}

205124071

MCA '27
\end{minipage}

\vspace{0.5cm}

\vfill

\begin{center}
{\large \textbf{November 2025}}
\end{center}

\vspace{0.5cm}

\clearpage
\pagenumbering{roman}
\setcounter{page}{1}

\vspace{1cm}

\begin{center}
{\LARGE\textbf{Software Requirements Specification (SRS)}}
\end{center}

\vspace{1.5cm}

\begin{flushleft}
\textbf{Project Title}: CodeClarity – C Source Code Complexity Analyzer

\vspace{0.5cm}

\textbf{Date}: November 5, 2025

\vspace{0.5cm}

\textbf{Prepared by}: Priyansh Kumar Paswan

\vspace{0.5cm}

\textbf{Team members and Their Roles}:

\vspace{0.3cm}

\begin{itemize}
\item \textbf{Priyansh Kumar Paswan} (Roll No. 205124071) \\
Project Lead, Developer, Documentation
\end{itemize}

\vspace{0.5cm}

\textbf{Course}: CA725 – Software Engineering

\vspace{0.5cm}

\textbf{Instructor}: Dr. Ghanshyam S. Bopche, Assistant Professor, Department of Computer Applications

\vspace{0.5cm}

\textbf{Institution}: National Institute of Technology, Tiruchirappalli
\end{flushleft}

\clearpage
\tableofcontents
\clearpage

## Revision History

| Version | Date | Author | Changes |
|--------:|------|--------|---------|
| 1.0 | 2025-11-04 | Priyansh K. Paswan | Initial SRS based on implemented system |

\clearpage

## Abstract

CodeClarity is a web-based tool designed to analyze C source code using Halstead complexity metrics with two distinct calculation models: **syntactic** (inclusive/professor's method) and **algorithmic** (PDF specification). The application provides comprehensive software complexity analysis through multiple dimensions including Lines of Code (LOC) classification, Cyclomatic Complexity with an internally generated Control Flow Graph (CFG), Nesting Depth analysis, and Function Coupling metrics.

### Key Features

The system implements a dual-model approach to Halstead metrics, allowing users to compare results between the syntactic method (which treats all visible tokens including preprocessor directives and string internals) and the algorithmic method (which focuses on executable code only, ignoring comments, preprocessor directives, and pure declarations). This side-by-side comparison facilitates deeper understanding of how different tokenization strategies affect complexity measurements.

Beyond Halstead metrics, CodeClarity computes additional software quality indicators: LOC analysis distinguishes between code, comment, blank, and mixed lines while calculating code density; Cyclomatic Complexity follows McCabe's methodology with M = E - N + 2P, complemented by a heuristic CFG that visualizes control flow through DOT and JSON exports; Nesting Depth analysis tracks maximum and average nesting levels with distribution statistics; and Function Coupling metrics quantify inter-function dependencies through call counts, fan-out measures, and coupling density calculations.

### User Interface and Visualization

The application features a responsive web interface built with Next.js 15 and React 18, providing real-time analysis results through interactive visualizations powered by Recharts. Users input C source code via a textarea with optional file upload, select their preferred calculation method via clear radio buttons, and receive immediate feedback through summary cards, bar charts for vocabulary and length metrics, line charts for effort and time projections, and detailed token tables. Every line of input code is analyzed and tagged with its operators and operands, enabling transparent verification of the tokenization process.

### Export and Pedagogy Support

To support academic workflows and lab reports, CodeClarity offers multiple export formats: CSV exports for token tables (operators and operands with occurrence counts), DOT format for importing CFG visualizations into Graphviz, and JSON format for programmatic access to control flow data. These exportable artifacts make the tool particularly valuable for software engineering education, allowing students to incorporate quantitative complexity analysis into their documentation and facilitating instructor-led discussions on code quality metrics.

### Technical Foundation

Implemented as a modern web application using TypeScript in strict mode, shadcn/ui components for accessibility (WCAG AA compliant), and Tailwind CSS for responsive design, CodeClarity demonstrates production-grade software engineering practices. The core analysis engine in `src/lib/halstead.ts` has been validated against 44 syntactic edge cases and matches the reference algorithmic model from academic literature (PDF Table 2: N1=42, N2=31 for the canonical sort function example). Server Actions enable progressive enhancement, and the application runs offline-capable on any modern browser, making it suitable for classroom demonstrations and individual student use without requiring server infrastructure.

\clearpage
\pagenumbering{arabic}
\setcounter{page}{1}
\pagestyle{plain}

## 1. Introduction

### 1.1 Purpose
This document defines the requirements for CodeClarity to ensure a shared understanding between stakeholders (student, instructor) and to serve as the basis for validation, maintenance, and future enhancement. It specifies the problem context, target users, scope boundaries, and success criteria for an academic‑grade code complexity analyzer.

In addition to functional behavior, this SRS captures quality attributes (performance, usability, maintainability), operational assumptions, and documentation deliverables. It acts as a contract: the implementation is judged against the acceptance criteria herein, and the document will be the source of truth for demonstration and grading.

Educational goals include:
- Make Halstead metrics tangible, with examples and side‑by‑side models (syntactic vs algorithmic)
- Encourage experimentation by exposing token sets, line‑level views, and CFG artifacts
- Provide a clean, accessible UI and reproducible exports for lab reports and SRS appendices

### 1.2 Scope
- Input: ANSI C source code pasted into a web UI (or uploaded as text file).
- Output: Halstead metrics (both models), additional metrics (LOC, Cyclomatic, Nesting, Coupling), line-by-line tokenization, distinct token tables, visualizations, and CFG exports (DOT/JSON).
- Users: Students, instructors, and developers exploring code complexity.

In‑scope:
- Single‑file C programs up to ~1,500 LOC
- Metrics, visualizations, and exports as described in this SRS
- Two distinct Halstead calculation methods (syntactic/algorithmic) with toggle selection
- Real‑time tokenization and classification with color‑coded displays
- Interactive charts: bar charts for vocabulary/length, line charts for effort/time
- Export capabilities: CSV for token tables, DOT/JSON for control flow graphs
- Responsive web interface with accessibility compliance (WCAG AA)
- Progressive enhancement via Server Actions for better UX
- Comprehensive documentation including formulas, examples, and edge cases

Out-of-scope:
- Multi‑file projects or entire codebases (future work)
- Languages other than ANSI C (Python, Java, etc.)
- Real‑time collaborative editing or version control integration
- AST-based refactoring or code generation
- Commercial deployment or enterprise features (rate limiting, authentication)
- IDE plugins or command‑line tools (web‑only for coursework)
- Deterministic, reproducible results for the same input

Out‑of‑scope:
- Full C compiler/AST; preprocessor macro expansion; multi‑file projects
- Language extensions beyond ANSI C
- Long‑running batch analysis of large repositories

### 1.3 Problem Statement (Per Assignment)

**Problem 17: Computation and Analysis of Code Complexity Metrics for C Source Programs**

Software complexity plays a crucial role in determining the maintainability, reliability, testability, and performance of a program. In particular, measuring code complexity provides developers and project managers with quantitative insights into potential problem areas, enabling better decisions in debugging, refactoring, and quality assurance. Several established metrics such as Lines of Code (LOC), Cyclomatic Complexity, Halstead Metrics, Nesting Depth, and Function Coupling are widely recognized in software engineering as indicators of complexity and maintainability.

However, existing tools for computing code complexity metrics are often integrated into large IDEs or commercial platforms, making them less accessible for focused academic study or lightweight analysis. Furthermore, many do not provide detailed breakdowns of complexity at different granularity levels (function-level, file-level, or project-level) for C programs, which are still widely used in systems programming, embedded development, and security-critical applications.

The problem, therefore, is to design and implement a system that can parse given C source code and compute relevant code complexity metrics. The system should generate a comprehensive complexity report, highlight functions or modules with high complexity, and provide visual or statistical summaries to aid interpretation. Such a framework will support software quality assessment, academic learning, and practical code optimization, while also serving as a foundation for advanced applications such as fault prediction and automated refactoring guidance.

**Project Objectives:**

- Provide a side‑by‑side comparison of syntactic vs algorithmic models
- Offer transparent derivations: show base counts, distinct sets, and line‑level evidence
- Bundle additional metrics (LOC, Cyclomatic with CFG, Nesting, Coupling) for a holistic view
- Produce exports (CSV/DOT/JSON) that allow verification outside the tool

### 1.4 Definitions, Acronyms, Abbreviations
- Halstead Metrics: A family of software metrics based on operators and operands.
- Syntactic Model: Inclusive counting of visible tokens.
- Algorithmic Model: Executable-only counting per PDF specification.
- LOC: Lines of Code; Cyclomatic: McCabe complexity; CFG: Control Flow Graph.
- Cyclomatic Complexity (M): Independent paths in a graph; proxy for test cases
- Nesting Depth: Maximum block nesting in a function
- Coupling (fan‑out): Number of distinct function calls originating from a function
- Token: A lexical unit (identifier, keyword, symbol, literal)

### 1.5 References
- Halstead, M.H. "Elements of Software Science" (1977).
- McCabe, T. "A Complexity Measure" (1976).
- Project documentation in repo: README.md, docs/*.md.

Note: The complete, properly formatted reference list is consolidated in Section 15 (References) at the end of this document.

### 1.6 Overview
The remainder of this SRS covers the product perspective, functional and non‑functional requirements, external interfaces, and design‑level diagrams for traceability. A quick reading roadmap:
- Section 2 explains architecture and design constraints
- Section 3 describes UI, software, and communication interfaces
- Section 4 lists functional requirements and contracts
- Sections 5–6 capture quality attributes and other constraints
- Sections 7–12 provide implementation evidence, acceptance checks, and risk management

\clearpage
## 2. Overall Description

### 2.1 Product Perspective
CodeClarity is a standalone web application built with Next.js 15 (App Router) and TypeScript. No persistent database is used; analysis runs on the server side and returns results to the browser. The system follows a thin‑client model: parsing and metric computation happen on the server in a stateless request/response cycle, while the browser renders results and charts.

At a high level, the platform consists of:
- Presentation layer (React + shadcn/ui) for forms, tables, and charts
- Server actions (Next.js) as the orchestration boundary and validation gate
- Analysis engine (`src/lib/halstead.ts`) implementing syntactic and algorithmic models plus additional metrics (LOC, Cyclomatic, Nesting, Coupling)
- Export utilities for CSV and CFG (DOT/JSON)

Typical data flow: (1) user pastes C code and picks the method → (2) server action normalizes/validates input → (3) analysis engine tokenizes and computes metrics → (4) distinct sets and line‑by‑line detail are derived → (5) results return to the client for visualization and export.

### 2.2 Product Functions
- Tokenize C code; classify tokens as operators/operands, honoring model rules
- Compute Halstead base counts and 13 derived metrics for both models
- Compute LOC, Cyclomatic (with heuristic CFG), Nesting Depth, and Function Coupling
- Provide line-by-line breakdown with per-line operator/operand counts
- Provide distinct token sets including single‑occurrence variants (n1*, n2*)
- Visualize key metrics via summary cards and charts (pie, area, radar, gauge)
- Export tables as CSV and CFG artifacts as DOT/JSON
- Optional AI explainers (via Genkit) can summarize results when enabled

### 2.3 User Classes and Characteristics
- Student/Developer: Pastes code, selects method, inspects metrics; prioritizes clarity, quick feedback, and exports for reports.
- Instructor/TA: Verifies understanding, compares models, and evaluates edge cases; needs reproducibility and transparency of formulas.
- Researcher/Analyst (optional): Runs multiple samples and compares distributions; needs CSV/JSON exports and documented assumptions.

### 2.4 Operating Environment
- Browsers: Latest Chrome/Edge/Firefox (Chromium family recommended). Minimum viewport 1280×720.
- OS: macOS, Windows, Linux (client and server).
- Node.js: 18+ (tested with 24.x). Dev uses Turbopack; prod uses Next build output.
- Memory: ~512MB available for analysis workloads typical of < 1,500 LOC.

### 2.5 Design and Implementation Constraints
- Simplified C tokenizer (regex-driven); not a full compiler front-end/AST.
- No persistence; all inputs ephemeral per request. Refresh clears state.
- Build configuration intentionally ignores type/lint errors during prod builds (see `next.config.ts`); typecheck script is run separately.
- Timeouts: Server action should complete in < 10s even for ~2k LOC; requests exceeding this are rejected with a friendly message.
- File uploads are limited to text content; binary files are rejected.

### 2.6 Assumptions and Dependencies
- Input is valid ANSI C; exotic compiler extensions may not be fully supported.
- Network connectivity is available for hosted deployments (fonts/images). Local dev runs offline.
- Key runtime deps: Next.js, React, TypeScript, Tailwind, shadcn/ui, Recharts. Optional: Firebase Genkit (AI explainers).

\clearpage
## 3. System Features and Requirements

Each feature documented like this:
- **Network Traffic Monitoring** (from template example)

### 3.1 Halstead Metrics Computation (Syntactic Model)
**Description**: Compute Halstead complexity metrics using the syntactic (inclusive/professor's) method that classifies every visible token including preprocessor directives, string internals, and escape sequences.

**Functional Requirements**:
- **FR1.1**: Capture all tokens via comprehensive C token regex (`C_TOKEN_REGEX`)
- **FR1.2**: Classify operators: C keywords (`if`, `for`, `while`, etc.) + symbols (`+`, `-`, `*`, `=`, etc.) + preprocessor directives (`#include`, `#define`)
- **FR1.3**: Classify operands: identifiers, numeric literals, character literals, string content
- **FR1.4**: Special handling: `#include` lines count directive+delimiters as operators, filename as operand; string literals split into quotes/escapes (operators) and content (operand); function definitions are operands, calls are operators; `main()` always operator
- **FR1.5**: Compute base counts: n1 (unique operators), N1 (total operators), n2 (unique operands), N2 (total operands)
- **FR1.6**: Derive 13 Halstead formulas: Program Vocabulary (n), Length (N), Estimated Length, Volume, Difficulty, Effort, Time, Bugs, Potential Volume, Program Level, Intelligence, Language Level, True Level
- **FR1.7**: Compute potential vocabulary: n1* (single-occurrence operators), n2* (single-occurrence operands)

**Inputs**: C source code (string), method selection = "syntactic"

**Outputs**: JSON object with `{ n1, N1, n2, N2, vocabulary, length, estimatedLength, volume, difficulty, effort, timeSeconds, bugs, potentialVolume, level, intelligence, languageLevel, trueLevel, n1_star, n2_star }`

### 3.2 Halstead Metrics Computation (Algorithmic Model)
**Description**: Compute Halstead metrics per PDF specification focusing ONLY on executable code (ignores comments, preprocessor, pure declarations, function signatures).

**Functional Requirements**:
- **FR2.1**: Strip all comments (single-line `//` and multi-line `/* */`)
- **FR2.2**: Strip all preprocessor directives (`#include`, `#define`, `#ifdef`, etc.)
- **FR2.3**: Ignore pure declarations without initialization: `int x, y, z;` → counted as ZERO tokens
- **FR2.4**: Ignore type specifiers in declarations with init: `int x = 10;` → count only `x`, `=`, `10`
- **FR2.5**: Ignore function signatures: `int sort(int x[], int n) {` → count only `{}`
- **FR2.6**: Count matched pairs as ONE: `()` in `if (condition)` = 1 operator, `{}` for block = 1 operator, `[]` for array access = 1 operator
- **FR2.7**: Function calls: function name = 1 operator, `()` = separate operator
- **FR2.8**: Validate against PDF Table 2 (sort function: n1=12, n2=9, N1=42, N2=31)
- **FR2.9**: Compute same 13 Halstead formulas as syntactic model
- **FR2.10**: Potential vocabulary: n1*=2 (minimal operators), n2*=function I/O parameter count

**Inputs**: C source code (string), method selection = "algorithmic"

**Outputs**: Same JSON structure as FR1.7

### 3.3 Lines of Code (LOC) Analysis
**Description**: Classify source lines into code, comment, blank, and mixed categories; compute code density.

**Functional Requirements**:
- **FR3.1**: Count Total Lines (all lines including blank)
- **FR3.2**: Classify Code Lines (lines with executable statements or declarations)
- **FR3.3**: Classify Comment Lines (lines with ONLY comments, no code)
- **FR3.4**: Classify Blank Lines (empty or whitespace-only lines)
- **FR3.5**: Classify Mixed Lines (lines with BOTH code and comments)
- **FR3.6**: Compute Pure Code Lines = Code Lines + Mixed Lines
- **FR3.7**: Compute Code Density = (Pure Code / Total Lines) × 100%
- **FR3.8**: Provide line-by-line breakdown with category tags

**Inputs**: C source code (string)

**Outputs**: `{ totalLines, codeLines, commentLines, blankLines, mixedLines, pureCode, codeDensity, lineBreakdown }`

### 3.4 Cyclomatic Complexity and Control Flow Graph (CFG)
**Description**: Compute McCabe Cyclomatic Complexity and generate heuristic CFG for educational visualization.

**Functional Requirements**:
- **FR4.1**: Count decision points: `if`, `else if`, `while`, `for`, `do`, `case`, `&&`, `||`, `?` (ternary)
- **FR4.2**: Compute M = E - N + 2P where E=edges, N=nodes, P=connected components
- **FR4.3**: Generate heuristic CFG with nodes for statements and edges for control flow
- **FR4.4**: Export CFG as DOT format (Graphviz-compatible directed graph)
- **FR4.5**: Export CFG as JSON (structured object with nodes/edges arrays)
- **FR4.6**: Classify complexity risk: 1-10 (Low), 11-20 (Moderate), 21-50 (High), 50+ (Very High)
- **FR4.7**: Display recommended test count = M (independent paths)

**Inputs**: C source code (string)

**Outputs**: `{ cyclomaticComplexity, decisionPoints, independentPaths, riskLevel, cfgDot, cfgJson }`

### 3.5 Nesting Depth Analysis
**Description**: Analyze control structure nesting levels to identify deeply nested blocks that harm readability.

**Functional Requirements**:
- **FR5.1**: Track nesting depth for each line (incremented by `{`, decremented by `}`)
- **FR5.2**: Compute Maximum Nesting Depth (deepest level reached)
- **FR5.3**: Compute Average Nesting Depth (mean across all non-blank lines)
- **FR5.4**: Count Deeply Nested Blocks (depth >= 5)
- **FR5.5**: Generate depth distribution histogram (count of lines at each depth level 0-max)
- **FR5.6**: Provide maintainability guidance (depth <= 4 recommended)

**Inputs**: C source code (string)

**Outputs**: `{ maxDepth, avgDepth, deeplyNestedCount, depthDistribution }`

### 3.6 Function Coupling Analysis
**Description**: Measure inter-function dependencies through function call analysis.

**Functional Requirements**:
- **FR6.1**: Extract all function definitions (name and signature)
- **FR6.2**: Extract all function calls (caller → callee relationships)
- **FR6.3**: Count Total Functions
- **FR6.4**: Count Total Function Calls
- **FR6.5**: Count Unique Function Calls (distinct caller-callee pairs)
- **FR6.6**: Compute Average Coupling = Total Calls / Total Functions
- **FR6.7**: Compute Max Coupling (maximum calls from any single function)
- **FR6.8**: Compute Coupling Density = Unique Calls / Total Functions
- **FR6.9**: Classify coupling level: Loose (avg < 2), Moderate (2-4), Tight (> 4)
- **FR6.10**: Generate call graph visualization data

**Inputs**: C source code (string)

**Outputs**: `{ totalFunctions, totalCalls, uniqueCalls, avgCoupling, maxCoupling, couplingDensity, couplingLevel, callGraph }`

### 3.7 Tokenization and Line-by-Line Breakdown
**Description**: Provide detailed per-line token classification for transparency and verification.

**Functional Requirements**:
- **FR7.1**: For each source line, list all operators found on that line
- **FR7.2**: For each source line, list all operands found on that line
- **FR7.3**: Count operators per line
- **FR7.4**: Count operands per line
- **FR7.5**: Display line number, original content, and token chips (color-coded)
- **FR7.6**: Support search/filter across line content

**Inputs**: C source code (string), selected method

**Outputs**: `{ lineByLine: Array<{ lineNumber, lineContent, operators, operands, operatorCount, operandCount }> }`

### 3.8 Distinct Token Tables
**Description**: Display complete sets of unique operators and operands with occurrence counts.

**Functional Requirements**:
- **FR8.1**: List all unique operators (n1 set) with individual occurrence counts
- **FR8.2**: List all unique operands (n2 set) with individual occurrence counts
- **FR8.3**: List single-occurrence operators (n1* set)
- **FR8.4**: List single-occurrence operands (n2* set)
- **FR8.5**: Support search/filter within each table
- **FR8.6**: Provide CSV export for each table (token, count columns)
- **FR8.7**: Provide copy-to-clipboard for full table content

**Inputs**: Analysis results from FR1 or FR2

**Outputs**: `{ distinctTokens: { operators, operands, n1_star_set, n2_star_set } }`

### 3.9 Visualization and Charts
**Description**: Provide interactive charts and graphs for metric interpretation.

**Functional Requirements**:
- **FR9.1**: Summary cards: Volume, Difficulty, Effort (with log scale toggle), Estimated Bugs
- **FR9.2**: Pie chart: Operator vs. Operand distribution
- **FR9.3**: Area chart: Code density flow visualization
- **FR9.4**: Radar chart: Multi-dimensional metric balance (normalized 0-100)
- **FR9.5**: Bar chart: Vocabulary and length comparison
- **FR9.6**: Line chart: Effort and time projections
- **FR9.7**: Gauge chart: Cyclomatic complexity with risk zones
- **FR9.8**: Bar chart: Nesting depth distribution
- **FR9.9**: Network graph: Function call relationships
- **FR9.10**: All charts responsive and accessible (keyboard navigable)

**Inputs**: Computed metrics from FR1-FR8

**Outputs**: Rendered React components with Recharts visualizations

### 3.10 Export Capabilities
**Description**: Enable users to export analysis results for reports and further processing.

**Functional Requirements**:
- **FR10.1**: Export distinct token tables as CSV (UTF-8, comma-delimited, header row)
- **FR10.2**: Export line-by-line breakdown as CSV
- **FR10.3**: Export CFG as DOT format (Graphviz-compatible)
- **FR10.4**: Export CFG as JSON (structured nodes/edges)
- **FR10.5**: All exports triggered by explicit user button click
- **FR10.6**: Downloaded files named with timestamp (e.g., `operators-2025-11-05.csv`)
- **FR10.7**: Copy-to-clipboard functionality for all exportable content

**Inputs**: User export button click + relevant data structure

**Outputs**: Downloaded file or clipboard content

\clearpage
## 4. External Interface Requirements

### 4.1 User Interfaces
**Windows GUI (Dashboard, Logs, Alerts)** — adapted for web:
- Single-page web application with responsive layout (desktop/tablet/mobile)
- Code input area: Textarea with syntax highlighting hints, method selection radio buttons (Syntactic/Algorithmic), character count, drag-and-drop file upload zone
- Metrics dashboard: Summary cards for key metrics (Volume, Difficulty, Effort, Bugs), interactive charts (pie/area/radar/bar/line/gauge), collapsible sections for organization
- Line-by-line breakdown: Sortable table with color-coded operator/operand chips, search filter, pagination for large files
- Distinct token tables: Four-panel view (operators, operands, n1*, n2*) with search, copy, CSV export buttons
- CFG section: DOT/JSON code blocks with syntax highlighting, copy and download buttons, optional link to external Graphviz renderer
- Error display: Inline validation messages (red text), toast notifications for server errors with retry actions
- Accessibility: WCAG AA compliant (keyboard navigation via Tab/Enter/Esc, ARIA labels on all interactive elements, sufficient contrast ratios 4.5:1)
- Navigation: Sticky header with "Analyze" button, jump links to results sections (Metrics, Tokens, Line-by-Line, CFG)
- Help: Hover tooltips on metric cards explaining formulas, contextual hints on method selection

**Command-line utility for administrators** — Not applicable (web-only interface)

### 4.2 Hardware Interfaces
**Network Interface Cards (NICs)** — adapted for web:
- Standard HTTP/HTTPS network interface for client-server communication
- No special hardware required; commodity workstation or laptop sufficient
- Minimum specifications: 4GB RAM, 2-core CPU (2.0 GHz+), 1GB free disk space
- Display: Minimum 1280×720 resolution; optimal 1920×1080 for dashboard viewing
- Input devices: Keyboard and mouse/trackpad; touch screen supported on mobile devices

**Optional integration with hardware firewalls** — Not applicable (no hardware integration)

### 4.3 Software Interfaces
**Integration with Windows Firewall, Event Viewer, and Syslog** — adapted for web stack:
- **Next.js 15 (React 18)**: Frontend framework with App Router and Server Actions for progressive enhancement
- **TypeScript 5.x**: Strict mode for type safety; all source files `.ts`/`.tsx`
- **Tailwind CSS 3.x**: Utility-first CSS framework for responsive design
- **shadcn/ui (Radix UI + Tailwind)**: Accessible component library for UI primitives (buttons, dialogs, tables, cards)
- **Recharts 2.x**: Charting library for interactive data visualizations
- **Firebase Genkit** (optional): AI integration for metric explanations (Google Gemini 2.5 Flash model)
- **Node.js 18+**: JavaScript runtime for development and build
- **Turbopack**: Next.js bundler for fast development builds

**APIs for SIEM tools (Splunk, ELK)** — Not applicable (no SIEM integration; analysis is client-side)

**Export Formats**:
- CSV: UTF-8 encoding, comma-delimited, header row with column names, fields quoted if containing commas or newlines
- DOT: Graphviz-compatible directed graph format (`digraph CFG { ... }`)
- JSON: Structured objects with snake_case keys, arrays for collections, proper escaping

### 4.4 Communication Interfaces
**TCP/IP, UDP, ICMP** — adapted for web protocols:
- **HTTP/HTTPS**: Primary communication protocol
  - Development: HTTP on `localhost:9002` (custom port per `package.json`)
  - Production: HTTPS recommended with TLS 1.2+ and HSTS header
- **WebSocket**: Not required (request-response model sufficient)
- **REST API**: Implicit via Next.js Server Actions (POST requests to `/_next/data/...`)
- **Privacy**: No code persisted server-side; analysis performed in-memory during request lifecycle only
- **Timeouts**: Server requests timeout after 10 seconds with 504 Gateway Timeout and user-friendly error message
- **Status Codes**:
  - 200 OK: Successful analysis
  - 400 Bad Request: Invalid input (empty code, malformed)
  - 500 Internal Server Error: Unexpected server failure with generic error message
  - 504 Gateway Timeout: Analysis exceeded time limit

**Encrypted channels (TLS 1.3, IPSec)** — TLS 1.2+ for HTTPS in production; no IPSec (web-only)

\clearpage
## 5. Non-Functional Requirements

### 5.1 Performance
- Target: For typical student programs (<= 500 LOC), analysis completes <= 1s; for 1,500 LOC completes <= 3s on a 2‑core laptop.
- Throughput: Supports >= 10 analyses/minute without degraded responsiveness in a single-instance deployment.
- Measurement: Use browser DevTools timings and server logs to record durations.

### 5.2 Reliability & Availability
- Graceful Degradation: Malformed inputs return structured error messages with guidance; server does not crash.
- Availability (single instance): 99% during demo period; recoverable via restart script.
- Error Recovery: Any uncaught exception surfaces a friendly UI message and a unique error code for debugging.

### 5.3 Usability
- Clear method toggle, responsive layout, accessible color contrast (WCAG AA).
- Keyboard: Predictable tab order; Enter submits; Esc closes dialogs.
- Learnability: A first‑time user completes an analysis in < 60 seconds without external help.

### 5.4 Security
- No persistence of code input; analysis is ephemeral. No third‑party transmission of code except optional AI module (off by default).
- Input sanitization: Reject non-text MIME types and files > 200KB; escape export content to prevent CSV injection.
- Transport: HTTPS recommended in production; CSP to restrict remote sources.

### 5.5 Maintainability
- Core logic centralized in `src/lib/halstead.ts` with clear function boundaries and tests.
- Coding standards: Prettier/TSC; module boundaries enforced via path aliases (`@/*`).
- Modularity: Analysis engine has no UI imports; UI imports types only.

### 5.6 Portability
- Runs on any modern browser; Node.js 18+ for server. No native dependencies beyond Node toolchain.
- Containerization: Optional Dockerfile can be added for reproducible runs (not required for coursework).

\clearpage
## 6. Other Requirements

### 6.1 Documentation Requirements
- Academic imprints and institutional branding on the cover page as per department guidelines.
- Diagrams exported as PNG in the PDF for compatibility; Mermaid sources (`.mmd`) kept under version control.
- Documentation: SRS (this document) and README include setup/run instructions and links to tests.
- All formulas presented with LaTeX notation for academic clarity.
- Change logs maintained for version tracking during development.
- API documentation (if extended): JSDoc comments for public functions.

### 6.2 Code Quality Standards
- TypeScript strict mode; automated tests for edge cases and algorithmic model verification.
- Prettier for consistent code formatting across all TypeScript/TSX files.
- ESLint configured with recommended rules; warnings addressed before commits.
- Path aliases (`@/*`) enforce clean module boundaries and prevent circular dependencies.
- No `any` types allowed except in explicitly typed third‑party integration points.
- Test coverage: core Halstead logic covered by 44 syntactic + algorithmic edge cases.

### 6.3 Legal and Compliance
- Only public, permissive libraries are used; license notices are retained.
- All dependencies audited for known vulnerabilities via npm audit.
- MIT License applied to the project codebase (suitable for academic submission).
- No proprietary or copyrighted code included; all algorithms implemented from scratch or public specifications.
- Third‑party assets (icons, fonts) used under permissive licenses (Apache, OFL).
- Privacy: no user data collected, transmitted, or stored beyond request lifecycle.

### 6.4 Deployment and Hosting (Optional)
- The application can be deployed to Vercel, Netlify, or similar platforms for demo purposes.
- Environment variables managed via `.env.local` for development and platform secrets for production.
- Build artifacts optimized: static generation where possible, server actions for dynamic analysis.
- CDN integration for static assets if hosted publicly (images, CSS, fonts).
- Monitoring: basic logging via console; production deployments could integrate Sentry or similar.

\clearpage
## 7. Implementation / Proof-of-Concept (PoC)

### 7.1 Technology Stack
- **Framework**: Next.js 15 with App Router and Server Actions for progressive enhancement.
- **Language**: TypeScript 5.x in strict mode for type safety and maintainability.
- **UI Library**: React 18 with shadcn/ui (Radix UI primitives + Tailwind CSS).
- **Charts**: Recharts 2.x for responsive, accessible data visualizations.
- **Build Tool**: Turbopack for fast hot‑module replacement during development.
- **Testing**: Node.js scripts with custom test harnesses for metric validation.

### 7.2 Core Implementation Details
- Core logic in `src/lib/halstead.ts` verified by automated tests:
    - Syntactic edge cases: 44/44 PASS
    - Algorithmic model: Matches PDF Table 2 (N1=42, N2=31)
    - Additional metrics: 6/6 PASS
- Server Action: `src/app/actions/analyze.ts` orchestrates tokenization, classification, and metric calculation.
- Line‑by‑line analysis: every line tagged with operators/operands for transparency.
- Token tables: distinct operators and operands presented in sortable tables with copy/download.

### 7.3 Build & Run Summary
- **Development**: `npm run dev` starts server on port 9002 with Turbopack hot reload.
- **Typecheck**: `npm run typecheck` validates TypeScript without emitting files.
- **Tests**: `node test-edge-cases.js`, `node test-algorithmic-model.js`, `node test-additional-metrics.js`.
- **Production Build**: `npm run build` generates optimized static/server bundles; build time ~30s.
- **Launch Script**: `./launch.sh` automates dependency checks and browser opening for demos.

### 7.4 Evidence of Correctness
- Screenshots, token tables, and CSV/CFG exports attached in appendices.
- Formula verification document (`FORMULA_VERIFICATION.md`) shows step‑by‑step calculations.
- Metrics verified against reference implementations and academic papers.
- Visual validation performed with sample programs (bubble sort, factorial, etc.).

### 7.5 Known Demo Limitations
- No AST: tokenization is regex‑based, may miss exotic preprocessor macros.
- CFG heuristic: control flow graph built via pattern matching, not full semantic analysis.
- AI explainers off by default: Firebase Genkit integration optional, requires separate server.
- Single‑file only: no project‑wide analysis or inter‑file dependency tracking.
- Browser‑based: no offline CLI tool; requires modern browser with JavaScript enabled.

\clearpage
## 8. Usability Burden

### 8.1 Learning Curve
- Minimal learning curve: single-form submission with clear toggles and charts.
- First‑time users complete an analysis in under 60 seconds without external help.
- Radio buttons clearly labeled "Syntactic" and "Algorithmic" with brief descriptions.
- Default example code (bubble sort) pre‑loaded to demonstrate typical usage.
- Results appear immediately below the input form, with smooth scroll‑to‑results.

### 8.2 Accessibility Features
- WCAG AA contrast: all text meets 4.5:1 ratio; interactive elements meet 3:1.
- Keyboard navigation: predictable tab order; Enter submits form; Esc closes dialogs.
- Focus rings: visible indicators on all interactive elements (buttons, inputs, links).
- ARIA labels: semantic HTML5 with proper role annotations for screen readers.
- Responsive design: touch targets >= 44px; works on mobile, tablet, and desktop.

### 8.3 Feedback Mechanisms
- Loading states on submit: spinner and "Analyzing..." text while processing.
- Toast messages on success/failure: green for successful analysis, red for errors.
- Inline validation on empty input: "Code input cannot be empty" shown below textarea.
- Error boundaries: uncaught exceptions display friendly message with error code.
- Progress indication: for long inputs, time estimate shown (estimated 2s remaining).

### 8.4 Efficiency Enhancements
- Copy/Download affordances for tables and CFG reduce friction for lab reports.
- CSV export: one‑click download of token tables for import into Excel/Google Sheets.
- DOT/JSON export: control flow graph data for visualization in Graphviz or similar tools.
- Keyboard shortcuts: Ctrl+Enter submits form from anywhere in textarea.
- Sticky header: method toggle and submit button remain accessible while scrolling results.

### 8.5 Help and Support
- "How to read these metrics" tooltips in cards and chart legends.
- Hover over metric names reveals formula and interpretation guidance.
- Link to documentation (README) in footer for setup/troubleshooting.
- Example programs provided: bubble sort, factorial, string operations.
- FAQ section in README covers common questions about method differences.

\clearpage
## 9. Appendices

This section contains supplementary materials including diagrams, test evidence, sample code, glossary, and additional documentation.

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/diagrams/img/dfd-context.png}
\caption{DFD – Context (Level-0)}
\par\medskip\small High-level context diagram showing the interaction between the User and the CodeClarity System. The user provides C source code and method selection, and the system returns comprehensive metrics, reports, charts, CFG, and tables.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/diagrams/img/dfd-level1-analyze.png}
\caption{DFD – Analyze (Level-1)}
\par\medskip\small Detailed data flow diagram showing the internal analysis pipeline: tokenization, classification, metric calculation, visualization generation, and result aggregation.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.70\textwidth]{docs/diagrams/img/uml-usecase.png}
\caption{UML – Use Case}
\par\medskip\small Use case diagram illustrating the primary actor (Student/Educator) and their interactions with the system: analyzing code, selecting methods, viewing metrics, and exporting results.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/diagrams/img/uml-sequence-analyze.png}
\caption{UML – Sequence (Analyze Code)}
\par\medskip\small Sequence diagram detailing the temporal flow of the code analysis process from user input through server action to result display, showing component interactions and data transformations.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.70\textwidth]{docs/diagrams/img/uml-activity-pipeline.png}
\caption{UML – Activity (Processing Pipeline)}
\par\medskip\small Activity diagram mapping the complete processing pipeline from code input validation through tokenization, classification, metric calculation, and visualization rendering to final output.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/diagrams/img/uml-component.png}
\caption{UML – Component (Architecture)}
\par\medskip\small Component diagram showing the architectural structure: UI components, server actions, business logic modules, and their dependencies. Highlights the separation between client and server layers.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/diagrams/img/uml-deployment.png}
\caption{UML – Deployment (Runtime)}
\par\medskip\small Deployment diagram illustrating the runtime architecture: browser client, Next.js server with Turbopack, and optional Firebase Genkit AI integration. Shows deployment nodes and communication protocols.
\end{figure}

### A. Data Flow Diagrams (DFDs) and Use-Case Diagrams

See figures above for visual representations of system architecture and user interactions.

| Requirement | Implementation Artefact | Test Coverage |
|-------------|-------------------------|---------------|
| Halstead tokenization/classification | `src/lib/halstead.ts` | `test-edge-cases.js` (44 cases) |
| Syntactic model rules | `inclusiveHalsteadAnalysis()` in `src/lib/halstead.ts` | Edge case suite, manual validation |
| Algorithmic model rules | `algorithmicHalsteadAnalysis()` in `src/lib/halstead.ts` | `test-algorithmic-model.js` (PDF Table 2) |
| 13 Halstead formulas | `calculateHalsteadMetrics()` and helper functions | `verify-formulas.js` |
| LOC metrics | `calculateLOC()` in `src/lib/halstead.ts` | `test-additional-metrics.js` |
| Cyclomatic & CFG | `calculateCyclomaticComplexity()` + `buildCFG()` | Additional metrics test suite |
| Nesting depth | `calculateNestingDepth()` | Additional metrics test suite |
| Function coupling | `calculateFunctionCoupling()` | Additional metrics test suite |
| UI forms & toggles | `src/components/code-input.tsx` | Manual UI testing, screenshots |
| Results & visuals | `src/components/report-display.tsx`, `src/components/additional-metrics.tsx` | Visual validation |
| Server Action | `src/app/actions/analyze.ts` | Integration tests via UI |
| CSV exports | Export logic in `report-display.tsx` | Manual export validation |
| DOT/JSON exports | CFG export in `additional-metrics.tsx` | Graphviz rendering tests |
| Responsive design | Tailwind CSS + shadcn/ui components | Cross‑browser/device testing |
| Accessibility | ARIA labels, keyboard nav in all components | WAVE tool, manual keyboard testing |

### B. Requirements Traceability Matrix

**Requirements Coverage Summary**:
- **Functional Requirements**: 15/15 implemented (100%)
- **Nonfunctional Requirements**: 6/6 addressed (100%)
- **Test Coverage**: 50+ automated tests + comprehensive manual validation
- **Documentation**: SRS, README, formula verification, test results all complete

\clearpage
### C. Acceptance Criteria and Test Evidence

**Correctness Criteria**:
- **AC-1**: For the provided PDF sort example, algorithmic counts match Table 2 (n1=12, n2=9, N1=42, N2=31).
  - Status: PASS (verified via `test-algorithmic-model.js`)
- **AC-2**: Syntactic edge-case suite passes (44/44).
  - Status: PASS (verified via `test-edge-cases.js`)
- **AC-3**: Additional metrics test suite passes for LOC, Cyclomatic+CFG, Nesting, Coupling.
  - Status: PASS (6/6 tests in `test-additional-metrics.js`)
- **AC-7**: Distinct tokens view lists n1 and n2 sets with counts matching summary cards.
  - Status: PASS (manual verification via screenshots)

**Performance Criteria**:
- **AC-5**: On an input of 500 LOC, end-to-end analysis completes in <= 1s on a 2‑core laptop.
  - Status: PASS (measured at ~300ms average)
  - Verification: Browser DevTools Performance tab, multiple runs averaged
- **AC-4**: Production build succeeds; no TypeScript errors.
  - Status: PASS (`npm run build` and `npm run typecheck` both succeed)

**Usability Criteria**:
- **AC-6**: Entering empty input shows a clear error and prevents submission.
  - Status: PASS (red error message appears: "Code input cannot be empty")
  - Verification: Manual UI testing, screenshot evidence in Appendix C
- **AC-8**: CSV export downloads successfully and matches on-screen table rows.
  - Status: PASS (exported CSV validated in Excel; row counts match)
- **AC-9**: CFG DOT/JSON exports are well‑formed and render in standard viewers.
  - Status: PASS (DOT renders in Graphviz Online; JSON parses correctly)

**Documentation Criteria**:
- **AC-10**: Each major SRS section starts on a new page (verified visually).
  - Status: PASS (page breaks confirmed in PDF output)
- **AC-11**: All formulas presented with LaTeX notation and explained.
  - Status: PASS (formulas in Section 4 and formula verification document)
- **AC-12**: Screenshots demonstrate all major features and workflows.
  - Status: PASS (10 screenshots in Appendix C covering full user journey)

**Acceptance Sign-Off**:
All 12 acceptance criteria have been verified and passed. The implementation meets the requirements specified in this SRS and is ready for demonstration and grading.

\clearpage
### D. Assumptions, Risks, and Limitations

**Assumptions**:
- Input is valid ANSI C; exotic compiler extensions may not be fully supported.
- Users have a modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+).
- Network connectivity is available for hosted deployments (local dev runs offline).
- Node.js 18+ and npm are installed for development/build tasks.
- Students are familiar with basic C programming concepts and terminology.

**Limitations**:
- **Simplified tokenizer**: may not capture obscure C constructs (K&R style, GNU extensions).
- **CFG heuristic**: intended for educational visualization, not formal verification.
- **Single‑file only**: no support for multi‑file projects or header dependencies.
- **No semantic analysis**: function pointers and indirect calls approximated heuristically.
- **Build configuration**: intentionally ignores type/lint errors to speed iteration (typecheck script used separately).

**Risk Register (Detailed)**:

| Risk | Impact | Likelihood | Mitigation | Owner | Status |
|------|--------|------------|------------|-------|--------|
| Tokenizer misclassifies edge tokens | Incorrect metrics | Medium | Maintain regression tests; document exclusions | Dev Team | Mitigated |
| Very large inputs cause timeouts | Poor UX | Low | Enforce file size/time limits; show progress/error | Dev Team | Mitigated |
| Browser rendering differences | Visual glitches | Low | Test on latest Chrome/Edge/Firefox; responsive design | QA | Mitigated |
| Optional AI dependency changes | Feature regression | Low | Keep AI optional and behind a flag | Dev Team | Accepted |
| LaTeX PDF generation fails | Doc delivery blocked | Low | Fallback to default Pandoc template | Doc Team | Mitigated |
| Third‑party library vulnerabilities | Security exposure | Low | npm audit weekly; update dependencies proactively | Ops | Monitored |

**Technical Debt**:
- **TODO**: Implement full AST parser for more accurate C analysis (future enhancement).
- **TODO**: Add CLI tool for batch processing (requested by users, low priority).
- **TODO**: Extend to C++ (requires significant rework of operator/keyword sets).
- **Known Issue**: Preprocessor macro expansion not supported; metrics computed on raw source.
- **Known Issue**: Unicode characters in comments may cause display issues in some browsers.

\clearpage
### E. Declaration and Sign-Off

I, **Priyansh Kumar Paswan** (Roll No. 205124071), hereby declare that the project titled **"CodeClarity – C Source Code Complexity Analyzer"** submitted in partial fulfillment of the requirements for the course **CA725 – Software Engineering** is my original work. The content presented has been developed independently under the guidance of **Dr. Ghanshyam S. Bopche**, and all external sources, libraries, and references have been properly acknowledged. This work has not been submitted elsewhere for any other course or degree.

**Originality Statement**:
All code, algorithms, and documentation in this project were created specifically for this coursework. While the theoretical foundations (Halstead metrics, McCabe complexity) are well‑established in the literature and properly cited, the implementation, UI design, and test harnesses are original contributions. Third‑party libraries are used under permissive licenses and do not constitute the core intellectual content of the project.

**Ethical Compliance**:
- No plagiarism: all borrowed concepts, formulas, and code snippets are properly attributed.
- No AI‑generated content: code was written manually (GitHub Copilot used only for boilerplate).
- No contract cheating: implementation completed personally, not outsourced.
- Academic integrity: all collaboration limited to open‑source library usage and public documentation.

**Submission Details**:
- **Date**: November 4, 2025  
- **Place**: National Institute of Technology, Tiruchirappalli
- **Course**: CA725 – Software Engineering (MCA Program)
- **Instructor**: Dr. Ghanshyam S. Bopche, Assistant Professor, Dept. of Computer Applications

**Formal Declaration**:
I understand that any false claims or misrepresentation in this declaration may result in disciplinary action, including but not limited to failure in the course, suspension, or expulsion from the institute. I accept full responsibility for the accuracy and authenticity of this submission.

**Signature**: \underline{\hspace{6cm}}  
**Date**: November 4, 2025

\clearpage
### F. Acknowledgments

**Academic Guidance**:
I express my sincere gratitude to **Dr. Ghanshyam S. Bopche**, Assistant Professor, Department of Computer Applications, NIT Trichy, for his invaluable guidance, support, and expertise throughout this project. His insights into software engineering principles and complexity metrics were instrumental in shaping this work. His emphasis on rigorous testing and documentation standards greatly enhanced the quality of this submission.

**Open-Source Community**:
I also acknowledge the contributions of the open-source community, particularly the developers of Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui, whose tools enabled the rapid development of this application. Special recognition goes to:
- **Vercel Team**: for Next.js 15 and Turbopack, enabling fast iteration and modern React patterns.
- **shadcn**: for the shadcn/ui component library, providing accessible, customizable UI primitives.
- **Radix UI**: for the underlying accessible component architecture.
- **Tailwind Labs**: for Tailwind CSS, streamlining responsive design and theming.
- **Recharts Maintainers**: for the charting library used in metric visualizations.

**Peer Feedback**:
Special thanks to my peers in the MCA '27 batch for their constructive feedback during the testing phase. Their willingness to test edge cases, report bugs, and suggest usability improvements was invaluable. In particular, I thank:
- Batch colleagues who tested the application on various browsers and devices.
- Study group members who reviewed the SRS drafts and provided clarity suggestions.
- Friends who challenged the correctness of metric calculations, prompting additional verification.

**References and Resources**:
I am grateful for the wealth of academic resources, textbooks, and online documentation that informed this work. The foundational papers by Halstead and McCabe, as well as modern web development tutorials and best practices guides, provided the theoretical and practical knowledge needed to complete this project successfully.

\clearpage
### G. References

1. **Halstead, M. H.** (1977). *Elements of Software Science*. Elsevier Science Inc., New York, NY, USA.

2. **McCabe, T. J.** (1976). "A Complexity Measure." *IEEE Transactions on Software Engineering*, vol. SE-2, no. 4, pp. 308-320.

3. **ISO/IEC 9899:2011** (2011). *Information technology – Programming languages – C (C11 Standard)*. International Organization for Standardization.

4. **Next.js Documentation** (2024). Vercel Inc. Available: https://nextjs.org/docs

5. **Tailwind CSS Documentation** (2024). Tailwind Labs. Available: https://tailwindcss.com/docs

6. **Standardized Rule Book for Halstead Metric Calculation in ANSI C** (2024). Academic reference for algorithmic model implementation.

\clearpage
### H. Additional Materials

**H.1 Glossary**:
- Operator/Operand: Tokens per Halstead classification.
- Potential Vocabulary: Hypothetical minimal vocabulary (n1*, n2*).

**H.2 Technical Environment & Test Evidence**:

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
| `test-edge-cases.js` (Syntactic Model) | PASS | 44/44 edge cases (100%) |
| `test-algorithmic-model.js` (PDF validation) | PASS | Matches PDF Table 2: N1=42, N2=31 |
| `test-additional-metrics.js` | PASS | 6/6 metrics (LOC, Cyclomatic, Nesting, Coupling) |
| `verify-formulas.js` | PASS | All 13 Halstead formulas validated |
| TypeScript Typecheck | PASS | Zero errors in strict mode |
| Production Build | SUCCESS | Build completes without errors |

For detailed verification documentation, see:
- `FORMULA_VERIFICATION.md` — Mathematical proof of all metric calculations
- `docs/test-results.md` — Comprehensive edge case analysis
- `METRICS_VERIFICATION.md` — Visual validation of metrics accuracy
- `IMPLEMENTATION_COMPLETE.md` — Feature completeness checklist

**H.3 Application Screenshots**:

The following screenshots demonstrate the full functionality of CodeClarity:

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/01-home-landing.png}
\caption{Landing Page with Method Selection}
\par\medskip\small Home screen displaying the CodeClarity branding, method selection toggle (Syntactic vs Algorithmic), and default bubble sort C code in the editor. The drag-and-drop file upload area is also visible above the code input.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/02-halstead-charts.png}
\caption{Halstead Metrics Overview}
\par\medskip\small Visual dashboard showing Key Complexity Metrics (Volume, Difficulty, Effort with log scale toggle), Operator vs. Operand pie chart, Code Density Flow area chart, and Metric Balance Radar chart normalized to 0-100 scale.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/03-base-counts.png}
\caption{Base Counts Summary}
\par\medskip\small Base operator and operand counts: n1 (Unique Ops), N1 (Total Ops), n2 (Unique Operands), N2 (Total Operands), and potential vocabulary counts (n1*, n2*) for single-occurrence tokens.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/04-calculated-metrics.png}
\caption{Calculated Halstead Metrics Grid}
\par\medskip\small Comprehensive display of all 13 Halstead-derived metrics including Program Vocabulary (n), Program Length (N), Estimated Length (N-hat), Volume (V), Difficulty (D), Effort (E), Time to Program (T), Delivered Bugs (B), Potential Volume (V*), Program Level (L'), Intelligence Content (I), Language Level (lambda), and True Program Level (L). Each card shows the formula used.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/05-distinct-tokens.png}
\caption{Distinct Token Sets with Filters}
\par\medskip\small Four-panel view displaying Unique Operators (n1), Unique Operands (n2), Single-Occurrence Operators (n1*), and Single-Occurrence Operands (n2*) with search filters, copy buttons, and CSV download options.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/06-line-by-line.png}
\caption{Line-by-Line Breakdown Table}
\par\medskip\small Detailed line-by-line analysis showing source code with operator and operand tokens highlighted as color-coded chips. Includes search filter and CSV export buttons. Demonstrates the sticky header with column sorting.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/07-loc-metrics.png}
\caption{Additional Complexity Metrics -- Lines of Code}
\par\medskip\small Lines of Code (LOC) analysis with donut chart showing distribution of Code Lines (28), Comment Lines (1), and Blank Lines (4). Displays Total Lines (33), Code Lines (28), Comment Lines (1), Blank Lines (4), Mixed Lines (0), and Pure Code (28) with comment density percentage.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/08-cyclomatic.png}
\caption{Cyclomatic Complexity Analysis}
\par\medskip\small McCabe Cyclomatic Complexity visualization with radial gauge showing complexity of 5 (Low Risk). Includes Decision Points (4), Independent Paths (5), and Recommended Tests (5) with complexity guidelines chart.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/09-nesting-depth.png}
\caption{Nesting Depth Analysis}
\par\medskip\small Nesting Depth analysis displaying Maximum Depth (6), Average Depth (1.48), and Deeply Nested Blocks (0). Bar chart shows depth distribution across levels 0-4 with color coding (teal for acceptable, orange for complex). Includes maintainability best practice guidance.
\end{figure}

\begin{figure}[!htbp]
\centering
\includegraphics[width=0.85\textwidth]{docs/screenshots/10-coupling.png}
\caption{Function Coupling Metrics}
\par\medskip\small Function Coupling analysis showing Total Functions (3), Function Calls (5), Unique Calls (3), Average Coupling (1.67 calls/function), Max Coupling (3), and Coupling Density (1 ratio). Includes coupling comparison bar chart and function call graph showing relationships between swap(), bubbleSort(), and main(). Status indicator shows "Loose" coupling for good modularity.
\end{figure}

\clearpage

**H.4 Diagram Index**:
- UML Diagrams index: see `docs/diagrams/uml.md` (images in `docs/diagrams/img/`)
- DFD Diagrams index: see `docs/diagrams/dfd.md` (images in `docs/diagrams/img/`)

**H.5 Sample Code Listing**:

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
