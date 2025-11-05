# CodeClarity - C Source Code Complexity Analyzer

**Advanced Halstead Metrics Calculator with Dual Methodologies**

CodeClarity is a Next.js-based web application that analyzes C source code using comprehensive Halstead complexity metrics. It provides two distinct calculation methods (syntactic and algorithmic), sophisticated visual analytics, and detailed statistical reports for code quality assessment and optimization.

---

**Academic Project**  
**Course:** CA725 - Software Engineering  
**Institution:** National Institute of Technology, Tiruchirappalli  
**Program:** Master of Computer Applications (MCA '27)  
**Developer:** Priyansh Kumar Paswan  
**Roll Number:** 205124071  
**Department:** Department of Computer Applications  
**Instructor:** Dr. Ghanshyam S. Bopche, Assistant Professor (Dept. of Computer Applications)  
**Date:** November 2025

---

![CodeClarity Preview](https://via.placeholder.com/800x400/673AB7/FFFFFF?text=CodeClarity+Complexity+Analyzer)

## 🎯 Features

### Core Functionality
- **Dual Halstead Methodologies**: Choose between syntactic (inclusive) and algorithmic (executable-only) analysis models
- **13 Halstead Formulas**: Complete metric coverage including vocabulary, length, volume, difficulty, effort, time, bugs, and program level
- **Line-by-Line Analysis**: Detailed token-level breakdown showing operators and operands for each line
- **Token Distribution Tables**: View all distinct operators/operands with frequency counts
- **Potential Vocabulary (n1*, n2*)**: Identify code optimization opportunities

### Visual Analytics
- **Additional Complexity Metrics (4 interactive visuals):**
   - LOC Donut + distribution: code, comments, mixed, blank; comment density bar
   - Cyclomatic Radial Gauge: M score with risk level and guidelines
   - Nesting Bar Chart: depth distribution with best-practice callouts
   - Coupling Bar Chart: Avg vs Max coupling with function call graph section
- **Halstead Report Visuals:** overview cards, distinct vs total counts, and operator/operand comparisons
- **Modern Glassmorphism Design:** iOS-inspired blur effects and animations
- **Responsive Layout:** Mobile, tablet, and desktop optimized

### Architecture Diagrams
- UML Diagrams: Use Case, Sequence (analyze code), Activity, Component, Deployment  
   See docs: [UML Diagrams](./docs/diagrams/uml.md)
- DFD Diagrams: Context (Level-0) and Analyze Flow (Level-1)  
   See docs: [DFD Diagrams](./docs/diagrams/dfd.md)

### Advanced Features
- **Mathematical Validation**: All formulas verified via comprehensive test suite
- **Edge Case Handling**: 44+ test scenarios covering function pointers, preprocessor directives, escape sequences
- **TypeScript Type Safety**: Full type coverage with strict mode
- **Export-Ready Reports**: Comprehensive metric displays ready for documentation
 - **CFG Builder + Exports**: Heuristic control-flow graph is generated for cyclomatic; DOT/JSON copy and download actions in the UI

## 📋 Requirements Met

Based on **Problem 17: Computation and Analysis of Code Complexity Metrics for C Source Programs**:

✅ C source code parsing and analysis  
✅ Halstead complexity metrics calculation (all 13 formulas)  
✅ Visual summaries with graphs and charts  
✅ Statistical reports and detailed breakdowns  
✅ Standalone lightweight tool (web-based, no IDE integration)  
✅ Quality assessment and code optimization insights  
✅ Function-level token analysis  
✅ Educational and practical accessibility

See [`PROJECT_ASSESSMENT.md`](./PROJECT_ASSESSMENT.md) for detailed requirement fulfillment analysis.

See the full Software Requirements Specification: [`docs/SRS.md`](./docs/SRS.md)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (v20+ recommended)
- npm or pnpm package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd CodeClarity
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set up Firebase Genkit AI features:
   ```bash
   # Copy environment template
   cp .env.local.example .env.local
   
   # Add your Google API key for Genkit AI features
   GOOGLE_GENAI_API_KEY=your-api-key
   ```

### Running the Application

**Development Server:**
```bash
npm run dev
# Opens at http://localhost:9002
```

**Production Build:**
```bash
npm run build
npm start
```

**Type Checking:**
```bash
npm run typecheck
```

**Genkit AI Dev Server** (optional, for AI features):
```bash
npm run genkit:dev
# or with auto-reload
npm run genkit:watch
```

## 🎓 Two Calculation Models

### 1. Syntactic Model (Inclusive/Professor's Method)
**Philosophy:** Counts every visible token in the source code

**Special Handling:**
- **Preprocessor directives**: `#include <stdio.h>` → counts `#include`, `<`, `>`, `stdio.h`
- **String literals**: `"hello\n"` → counts `"`, `\n`, `hello`, `"` separately
- **Function definitions vs calls**: Tracked via pre-scanned function definition set
- **main()**: Always treated as operator (special rule)

**Use Case:** Comprehensive syntactic analysis, academic grading, maximum token visibility

**Documentation:** [`docs/syntactic-model.md`](./docs/syntactic-model.md)

### 2. Algorithmic Model (PDF Specification)
**Philosophy:** Measures executable code complexity only

**Ignores:**
- All preprocessor directives (`#include`, `#define`, etc.)
- All comments (single-line and multi-line)
- Pure declarations: `int x, y, z;` (completely ignored)
- Function signatures: `int sort(int x[], int n) {` (only `{}` counted)

**Special Rules:**
- **Matched pairs count as ONE**: `()`, `{}`, `[]` each counted once per pair
- **Declaration with initialization**: Ignore type specifier, count executable part only
- **Function calls**: Function name + `()` as separate operators

**Use Case:** Algorithm complexity analysis, research papers, executable code focus

**Documentation:** [`docs/algorithmic-model.md`](./docs/algorithmic-model.md)

**Validation:** Verified against PDF's `sort` function example (100% match)

## 📊 Halstead Metrics Explained

### Base Counts
- **n1**: Number of distinct operators
- **n2**: Number of distinct operands
- **N1**: Total number of operators
- **N2**: Total number of operands

### Derived Metrics
1. **Vocabulary (n)**: n1 + n2
2. **Length (N)**: N1 + N2
3. **Calculated Length (N̂)**: n1 × log₂(n1) + n2 × log₂(n2)
4. **Volume (V)**: N × log₂(n) (number of bits to encode the program)
5. **Difficulty (D)**: (n1 / 2) × (N2 / n2) (difficulty to write/understand)
6. **Effort (E)**: D × V (mental effort required)
7. **Time to Program (T)**: E / 18 seconds
8. **Delivered Bugs (B)**: V / 3000 (predicted defects)
9. **Program Level (L)**: 1 / D (abstractness)
10. **Potential Volume (V\*)**: (2 + n2\*) × log₂(2 + n2\*)
11. **Intelligence Content (I)**: V × L
12. **Language Level (λ)**: I / D²
13. **True Program Level (L')**: V\* / V

## 🧪 Testing & Validation

### Test Suites
- **`test-edge-cases.js`**: 44 comprehensive tests for syntactic model (100% pass rate)
- **`test-algorithmic-model.js`**: Validation against PDF's `sort` function example (matches Table 2)
- **`test-additional-metrics.js`**: LOC, Cyclomatic (+CFG), Nesting, Coupling tests including edge cases (100% pass rate)
- **`verify-formulas.js`**: Mathematical correctness proof for all 13 formulas

### Run Tests
```bash
node test-edge-cases.js
node test-algorithmic-model.js
node verify-formulas.js
```

See [`docs/test-results.md`](./docs/test-results.md) for detailed test analysis.

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router with Turbopack)
- **Language**: TypeScript 5 (strict mode)
- **UI Library**: React 18
- **Styling**: Tailwind CSS + shadcn/ui components
- **Charts**: Recharts 2.15.1
- **AI Integration**: Firebase Genkit + Google Gemini 2.5 Flash (optional)
- **Hosting**: Firebase Hosting compatible

## 📁 Project Structure

```
CodeClarity/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Main application page
│   │   ├── layout.tsx         # Root layout with theme
│   │   ├── globals.css        # Custom animations & glassmorphism
│   │   └── actions/
│   │       └── analyze.ts     # Server action for code analysis
│   ├── components/
│   │   ├── code-input.tsx     # Input form with model selection
│   │   ├── report-display.tsx # Results display with charts
│   │   ├── sticky-header.tsx  # Animated header component
│   │   ├── token-table.tsx    # Token distribution tables
│   │   ├── calculation-table.tsx # Metric formulas display
│   │   └── ui/                # shadcn/ui components
│   ├── lib/
│   │   ├── halstead.ts        # Core Halstead calculation engine
│   │   └── themes.ts          # Theme configuration
│   ├── contexts/
│   │   └── theme-context.tsx  # Theme provider
│   └── ai/
│       └── genkit.ts          # Genkit AI configuration
├── docs/
│   ├── syntactic-model.md     # Syntactic model specification
│   ├── algorithmic-model.md   # Algorithmic model specification
│   ├── blueprint.md           # Design system documentation
│   └── run-instructions.md    # Setup and execution guide
├── test-edge-cases.js         # Syntactic model test suite
├── test-algorithmic-model.js  # Algorithmic model validation
├── verify-formulas.js         # Formula correctness verification
└── PROJECT_ASSESSMENT.md      # Requirement fulfillment analysis
```

## 🎨 Design System

- **Primary Color**: Deep purple (#673AB7) - professional sophistication
- **Accent Color**: Teal (#009688) - vibrant highlights
- **Background**: Light gray (#F5F5F5) - clean readability
- **Typography**: 
  - Body: 'Inter' (grotesque sans-serif)
  - Headlines: 'Space Grotesk'
  - Code: 'Source Code Pro'
- **Effects**: Glassmorphism, blur animations, gradient text, stagger fade-in

See [`docs/blueprint.md`](./docs/blueprint.md) for complete design specifications.

## 📚 Documentation

- **[Syntactic Model Specification](./docs/syntactic-model.md)**: Complete tokenization rules, operator/operand classification, formula definitions
- **[Algorithmic Model Specification](./docs/algorithmic-model.md)**: PDF-based rules, executable code focus, validation examples
- **[Project Assessment](./PROJECT_ASSESSMENT.md)**: Detailed requirement fulfillment analysis with scoring
- **[Blueprint](./docs/blueprint.md)**: Design system, color palette, typography, UI guidelines
- **[Run Instructions](./docs/run-instructions.md)**: Setup, configuration, deployment guide
- **[Test Results](./docs/test-results.md)**: Edge case analysis, validation proofs

## 👨‍💻 Developer

**Priyansh Kumar Paswan**  
MCA '27, National Institute of Technology Trichy  
Software Engineering Project - Problem 17

## 🔮 Future Enhancements

- [ ] In-app DOT→SVG rendering for CFG (visual graph render)
- [ ] Per-function visualizations and ranking for all metrics
- [ ] One-click report export bundle (CSV/JSON/PDF)
- [ ] Multi-file project analysis
- [ ] Historical trend tracking
- [ ] AI-powered refactoring suggestions (via Genkit)
- [ ] Command-line interface (CLI)
- [ ] CI/CD integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Halstead complexity metrics theory by Maurice Halstead
- "Definitive Rule Set for Halstead Token Classification in ANSI C" PDF specification
- Next.js, React, and Tailwind CSS teams for excellent frameworks
- Firebase Genkit for AI integration capabilities
- shadcn/ui for beautiful component primitives
- Recharts for interactive data visualizations

---

**Built with ❤️ for code quality and educational accessibility**
