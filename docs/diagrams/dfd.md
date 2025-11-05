# Data Flow Diagrams (DFD) – CodeClarity

Project: CodeClarity – C Source Code Complexity Analyzer  
Course: CA725 – Software Engineering (NIT Tiruchirappalli)  
Developer: Priyansh Kumar Paswan (MCA '27)

DFDs emphasize how data moves through the system. We provide Context (Level-0) and Level-1 diagrams for the Analyze operation.

---

## Level-0 (Context Diagram)

```mermaid
flowchart LR
  ext[User]
  sys[[CodeClarity System]]

  ext -- C source code / method selection --> sys
  sys -- Metrics, reports, charts, CFG, tables --> ext
```

Notes:
- Treats CodeClarity as a single black box.
- External entity is the User only (no persistent DB).

---

## Level-1 (Analyze Flow)

```mermaid
flowchart TB
  ext[User]

  subgraph P1[1. Input & Validation]
    A1[Code Input]
    A2[Method Selection]
  end

  subgraph P2[2. Tokenization & Classification]
    B1[Tokenizer]
    B2[Classifier]
  end

  subgraph P3[3. Metrics Engine]
    C1[Counts (n1, n2, N1, N2)]
    C2[Halstead Formulas (13)]
    C3[Additional Metrics\nLOC, Cyclomatic+CFG, Nesting, Coupling]
  end

  subgraph P4[4. Results & Visualization]
    D1[Line-by-line Analysis]
    D2[Distinct Tokens]
    D3[Charts & Tables]
    D4[Exporters (CSV / DOT / JSON)]
  end

  DS1[(Token Set)]
  DS2[(Metrics Summary)]

  ext -- code + method --> A1
  ext -- method --> A2
  A1 --> B1
  A2 --> B2

  B1 --> B2
  B2 --> C1
  C1 --> C2
  C2 --> C3

  C1 -- write/read --> DS1
  C2 -- write/read --> DS2
  C3 -- write/read --> DS2

  C3 --> D1
  C3 --> D2
  D1 --> D3
  D2 --> D3
  D3 --> D4
  D4 -- reports, exports --> ext
```

Legend:
- Data Stores (DS1/DS2) are transient/in-memory (no persistent database).
- Tokenizer/Classifier rules differ by method (syntactic vs algorithmic).

---

## Traceability
- Tokenization & classification: `src/lib/halstead.ts`
- Metrics engine: `src/lib/halstead.ts` (Halstead + additional metrics)
- Visuals: `src/components/*` (charts/tables)
- Exports: in `src/components/additional-metrics.tsx` and `src/components/token-table.tsx`

---

### Rendered images

- Context (Level-0): ![DFD Context](./img/dfd-context.svg)
- Analyze (Level-1): ![DFD Level-1](./img/dfd-level1-analyze.svg)
