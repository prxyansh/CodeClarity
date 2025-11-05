# UML Diagrams – CodeClarity

Project: CodeClarity – C Source Code Complexity Analyzer  
Course: CA725 – Software Engineering (NIT Tiruchirappalli)  
Developer: Priyansh Kumar Paswan (MCA '27)

This document contains the core UML views for CodeClarity. Diagrams are written in Mermaid so they render on GitHub.

---

## 1) Use Case Diagram – End-to-End

```mermaid
flowchart LR
  actor[(User)]
  subgraph System[CodeClarity]
    UC1[Input C Code]
    UC2[Select Calculation Method]
    UC3[Run Analysis]
    UC4[View Halstead Metrics]
    UC5[View Additional Metrics]
    UC6[Review Line-by-Line Tokens]
    UC7[Export Tables / CFG]
  end

  actor --> UC1
  actor --> UC2
  actor --> UC3
  actor --> UC4
  actor --> UC5
  actor --> UC6
  actor --> UC7
```

Notes:
- UI components: `src/components/code-input.tsx`, `src/components/report-display.tsx`, `src/components/additional-metrics.tsx`.
- Server action: `src/app/actions/analyze.ts`.
- Business logic: `src/lib/halstead.ts`.

---

## 2) Sequence Diagram – Analyze Code (Happy Path)

```mermaid
sequenceDiagram
  autonumber
  participant U as User
  participant UI as CodeInput (Client)
  participant SA as analyzeCode (Server Action)
  participant HL as halstead.ts (Lib)
  participant RD as ReportDisplay (Client)

  U->>UI: Paste code + select method
  UI->>SA: submit(formData)
  SA->>HL: calculateHalsteadMetrics(code, method)
  HL-->>SA: { metrics, lineByLine, distinctTokens, additional }
  SA-->>UI: action result
  UI->>RD: render with result
  RD-->>U: Show metrics, tables, charts, CFG exports
```

---

## 3) Activity Diagram – Processing Pipeline

```mermaid
flowchart TD
  A[Receive code + method] --> B{Method?}
  B -- syntactic --> T1[Tokenize (C_TOKEN_REGEX)]
  B -- algorithmic --> T2[Preprocess (ignore comments, preprocessor, pure decls)]
  T1 --> C1[Classify tokens (operators/operands)]
  T2 --> C2[Classify executable tokens]
  C1 --> D[Count n1, n2, N1, N2]
  C2 --> D
  D --> E[Compute 13 Halstead formulas]
  E --> F[Compute additional metrics: LOC, Cyclomatic+CFG, Nesting, Coupling]
  F --> G[Prepare line-by-line + distinct tokens]
  G --> H[Return result to UI]
```

---

## 4) Component Diagram – High-Level Architecture

```mermaid
flowchart TB
  subgraph Client[Client (Browser)]
    C1[CodeInput]
    C2[ReportDisplay]
    C3[AdditionalMetrics]
    C4[Charts (Recharts)]
    C5[UI (shadcn/ui)]
  end

  subgraph Server[Next.js App Server]
    SA[Server Action: analyzeCode]
    LIB[Lib: halstead.ts\n- inclusiveHalsteadAnalysis()\n- algorithmicHalsteadAnalysis()\n- calculateLOC/cyclomatic/nesting/coupling\n- buildCFG()]
  end

  C1 --> SA
  SA --> LIB
  LIB --> SA
  SA --> C2
  C2 --> C4
  C2 --> C5
  C3 --> C4
```

---

## 5) Deployment Diagram – Runtime View

```mermaid
flowchart LR
  B[User Browser]
  NS[Next.js App (App Router)\nTurbopack Dev / Node Server]
  GS[(Genkit Dev Server)\n(optional during development)]

  B <--> NS
  NS <.-> GS
```

Legend:
- Browser renders client components and calls Server Actions.
- Next.js server executes analysis and returns results.
- Genkit server is optional and only used for AI-related dev tooling.

---

## Mapping to Repository
- UI: `src/components/*`, `src/app/page.tsx`
- Actions: `src/app/actions/analyze.ts`
- Logic: `src/lib/halstead.ts`
- Styles/UI: `src/app/globals.css`, `src/components/ui/*`
- - Docs: this file and `docs/*`

---

### Rendered images

- Use Case: ![UML Use Case](./img/uml-usecase.svg)
- Sequence (Analyze): ![UML Sequence](./img/uml-sequence-analyze.svg)
- Activity (Pipeline): ![UML Activity](./img/uml-activity-pipeline.svg)
- Component: ![UML Component](./img/uml-component.svg)
- Deployment: ![UML Deployment](./img/uml-deployment.svg)

````
