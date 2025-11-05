# CodeClarity - AI Agent Instructions

## Project Overview
CodeClarity is a Next.js 15 application that analyzes C source code using Halstead complexity metrics. It provides two calculation methods:
- **Syntactic** (inclusive/professor's method): Treats all visible tokens including preprocessor directives, string internals
- **Algorithmic** (PDF specification): Ignores comments, preprocessor, pure declarations, function signatures; counts only executable code

**Tech Stack**: Next.js 15 (Turbopack), React 18, TypeScript, Tailwind CSS, shadcn/ui, Firebase Genkit AI, Google Gemini

## Architecture & Key Components

### Core Business Logic (`src/lib/halstead.ts`)
The heart of the application implementing dual Halstead metric calculation methods:

#### Syntactic Model (`inclusiveHalsteadAnalysis()`)
The professor's method that classifies EVERY visible token. Handles special cases:
- `#include` lines: directive + delimiters as operators, filename as operand
- String literals: quotes and escape sequences (`\n`, `%d`) as operators, remaining text as operand
- Function definitions vs calls: definitions in pre-scanned `functionDefs` Set are operands, calls are operators
- `main()` is always an operator (special rule)
- Function pointer calls: `(*funcPtr)()` pattern recognition

**Token Classification**:
- Operators: `C_KEYWORDS` + `C_SYMBOLS` + `PREPROCESSOR_DIRECTIVES` sets
- Operands: identifiers, numeric/char literals, string content
- Uses `C_TOKEN_REGEX` for comprehensive C token extraction

#### Algorithmic Model (`algorithmicHalsteadAnalysis()`)
PDF specification-based method focusing on EXECUTABLE CODE ONLY:

**What's Ignored (PDF Section 4.5)**:
- All preprocessor directives (`#include`, `#define`, etc.)
- All comments (single-line and multi-line)
- Pure declarations without initialization: `int x, y, z;` → completely ignored
- Function signatures: `int sort(int x[], int n) {` → only `{}` counted
- Type specifiers in declarations with init: `int x = 10;` → count `x`, `=`, `10`; ignore `int`

**Matched Pairs Count as ONE**:
- `()` in `if (condition)` → ONE operator (not two separate symbols)
- `{}` for code blocks → ONE operator per pair
- `[]` for array access → ONE operator per pair

**Function Calls**:
- Function name: ONE operator
- `()`: separate operator
- Example: `printf("hello");` → `printf` (op), `()` (op), `"hello"` (opd), `;` (op)

**Implementation Notes**:
- Validated against PDF's `sort` function example (Table 2)
- Correctly produces: n1=12, n2=9, N1=42, N2=31
- PDF Section 5.3 summary has arithmetic errors (claims N1=39, N2=30), but Table 2 is correct

- **Potential Vocabulary Calculation**:
  - Syntactic: counts unique tokens that appear exactly once (`n1_star`, `n2_star`)
  - Algorithmic: n1_star=2 (minimal operators), n2_star=function I/O parameters count

### Server Actions (`src/app/actions/analyze.ts`)
- Uses Next.js 15 Server Actions (`'use server'`)
- Entry point: `analyzeCode(prevState, formData)` with progressive enhancement
- Accepts `method: 'syntactic' | 'algorithmic'` from form data
- Returns `{ metrics, lineByLine, distinctTokens, error }` structure

### Component Architecture

**State Management Pattern**: Uses `useActionState` hook (Next.js 15) for server actions
```tsx
const [state, formAction] = useActionState(analyzeCode, initialState);
```

**Key Components**:
- `code-input.tsx`: Main form with RadioGroup for method selection, Textarea for code, scrolls to results on analysis
- `report-display.tsx`: Displays metrics, line-by-line analysis, and token tables
- `calculation-table.tsx`, `token-table.tsx`: Metric visualization components

**UI Library**: shadcn/ui (Radix UI primitives + Tailwind) - components in `src/components/ui/`

### Design System (from `docs/blueprint.md`)
- **Colors**: Deep purple primary (#673AB7), light gray bg (#F5F5F5), teal accent (#009688)
- **Typography**: 'Inter' body, 'Space Grotesk' headlines, 'Source Code Pro' for code
- **Animations**: Subtle transitions, iOS-like blur effects, animated charts

## Development Workflows

### Running the App
```bash
npm run dev              # Next.js dev server on port 9002 with Turbopack
npm run build           # Production build (sets NODE_ENV=production)
npm run genkit:dev      # Start Genkit AI dev server
npm run genkit:watch    # Genkit with auto-reload
npm run typecheck       # TypeScript validation (no build)
```

**Port**: Custom dev port 9002 (see `package.json` scripts)

### Build Configuration Quirks
- `next.config.ts`: **Deliberately ignores TypeScript and ESLint errors during builds** (`ignoreBuildErrors: true`, `ignoreDuringBuilds: true`)
- Approved remote image patterns: placehold.co, images.unsplash.com, picsum.photos

### Path Aliases
- `@/*` maps to `src/*` (defined in `tsconfig.json`)
- Import example: `import { calculateHalsteadMetrics } from '@/lib/halstead'`

## Project-Specific Conventions

### File Organization
- **Duplicate structure**: Root-level files (`halstead.ts`, `utils.ts`, etc.) mirror `src/` directory
- **Components**: Client components (`'use client'`) in `src/components/`, server actions in `src/app/actions/`
- **AI Integration**: Genkit AI setup in `src/ai/genkit.ts` using Google Gemini 2.5 Flash model

### Halstead Calculation Method Toggle
When working with metric calculations, always consider BOTH methods:
```typescript
type CalculationMethod = 'syntactic' | 'algorithmic';
```
The `method` parameter fundamentally changes:
- Token classification approach (inclusive vs minimal)
- Potential vocabulary calculation (`n1_star`, `n2_star`)
- Typically passed through form data to server action

### Line-by-Line Analysis Structure
Every analysis returns detailed line analysis:
```typescript
interface LineAnalysis {
  lineNumber: number;
  lineContent: string;
  operators: string[];      // Tokens classified as operators on this line
  operands: string[];       // Tokens classified as operands on this line
  operatorCount: number;
  operandCount: number;
}
```

### Error Handling Pattern
Server actions return union type with explicit error state:
```typescript
{ metrics: HalsteadMetrics, ... } | { error: string }
```
Always check for `'error' in result` before accessing metrics.

### Default Code Example
The app provides a bubble sort C implementation as default (`code-input.tsx` lines 42-72). This demonstrates common C patterns and serves as testing baseline.

## AI Integration (Firebase Genkit)
- Model: `googleai/gemini-2.5-flash`
- Configuration in `src/ai/genkit.ts`
- Separate dev server: `npm run genkit:dev` or `genkit:watch`

## Testing & Validation
- No formal test suite currently
- Manual validation against "Standardized Rule Book for Halstead Metric Calculation in ANSI C" (referenced in blueprint)
- TypeScript strict mode enabled (`tsconfig.json`)

## When Making Changes

1. **Modifying metric calculation**: Update `src/lib/halstead.ts`, test with BOTH syntactic and algorithmic methods
   - Syntactic changes: modify `inclusiveHalsteadAnalysis()`
   - Algorithmic changes: modify `algorithmicHalsteadAnalysis()`
   - Run `test-edge-cases.js` for syntactic, `test-algorithmic-model.js` for algorithmic
2. **Adding UI components**: Follow shadcn/ui patterns in `src/components/ui/`, use design system colors
3. **Server action changes**: Remember `'use server'` directive and `useActionState` client-side pairing
4. **Genkit AI features**: Update `src/ai/genkit.ts` and restart Genkit dev server

## Documentation Files
- `docs/syntactic-model.md`: Complete syntactic model specification with formulas
- `docs/algorithmic-model.md`: Complete algorithmic model specification from PDF
- `docs/run-instructions.md`: Setup and execution guide
- `docs/test-results.md`: Edge case test analysis

## Test Suites
- `test-edge-cases.js`: 44 comprehensive tests for syntactic model (100% pass rate)
- `test-algorithmic-model.js`: Validation against PDF's `sort` function example

## Known Limitations
- C parser is simplified (noted in footer: "for demonstration purposes")
- Build-time errors ignored (intentional for rapid development)
