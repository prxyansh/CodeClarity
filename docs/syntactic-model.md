# CodeClarity – Syntactic (Inclusive) Halstead Model

Date: 2025-10-29
Source of truth: `src/lib/halstead.ts`
Scope: This document explains exactly how the syntactic (inclusive/professor's) model works in this codebase: tokenization, classification rules, potential vocabulary, formulas, outputs, and edge-case handling.

---

## 1) High-level contract
- Input: Raw C source code string
- Output: `{ metrics, lineByLine, distinctTokens }`
  - `metrics` = computed Halstead metrics (see Section 5)
  - `lineByLine[]` = per-line operators/operands and counts
  - `distinctTokens` = sets of unique operators/operands and potential vocabulary tokens
- Mode: `method = 'syntactic'` (the inclusive counting model)

---

## 2) Tokenization
- Comments are stripped first: `/* ... */` and `// ...` are removed.
- Token extraction uses `C_TOKEN_REGEX`:
  - `/#\w+|\b\w+(?:\.\w+)*\b|->|<<=|>>=|<=|>=|==|!=|&&|\|\||\+\+|--|\+=|-=|\*=|%=|\/=|&=|\^=|\|=|>>|<<|"(?:\\.|[^"])*"|'(?:\\.|[^'])'|\S/g`
  - Captures: preprocessor directives (`#include`, etc.), identifiers/keywords, compound operators, string/char literals, and any remaining non-whitespace single characters.

---

## 3) Operator and operand sets
- Syntactic operators are defined as the union:
  - `C_KEYWORDS` (subset): `auto, break, case, char, const, continue, default, do, double, else, enum, extern, float, for, goto, if, int, long, register, return, short, signed, sizeof, static, struct, switch, typedef, union, unsigned, void, volatile, while`
  - `C_SYMBOLS` (subset): `+ - * / % ++ -- == != > < >= <= && || ! & | ^ ~ << >> = += -= *= /= %= &= |= ^= <<= >>= ? : , -> ; ( ) [ ] { }`
  - `PREPROCESSOR_DIRECTIVES`: `#include, #define, #undef, #if, #ifdef, #ifndef, #else, #elif, #endif, #line, #error, #pragma`
- Operands: identifiers, numeric literals, char literals, and the remaining string content after extracting escape-format tokens.

---

## 4) Classification rules (syntactic/inclusive)
Rules are applied per line, in order, with special cases.

4.1 Pre-scan function definitions
- Regex: `\b(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+)\s+([a-zA-Z_]\w*)\s*\([^;{)]*\)\s*\{`
- Any identifier captured here is considered a function DEFINITION name.

4.2 Special handling for `#include` lines
- A line matching: `^#include\s+([<"])(.*)([>"])`
  - Operators: `#include`, left delimiter (`<` or `"`), right delimiter (`>` or `"`)
  - Operand: filename between delimiters (e.g., `stdio.h` or `myheader.h`)

4.3 String literals and internal operators
- When a token is a string literal `"..."`:
  - Add `"` (opening) and `"` (closing) as operators
  - Extract internal operators using `STRING_INTERNALS_REGEX`:
    - `/%[a-zA-Z%]|\\(?:[abfnrtv'"\\]|\?|x[0-9a-fA-F]{1,2}|[0-7]{1,3})/g`
    - Examples: `%d`, `\\n`, `\\t`, `\\x1F`, octal escapes, escaped quotes
  - Remove those internal operator tokens from the string content; the residual (if not empty/whitespace) is a single operand.

4.4 Numeric and char literals
- Numeric literals (including decimals, hex, octal, floats, exponent forms) are operands.
- Char literals (e.g., `'a'`, `'\n'`) are operands.

4.5 Identifiers and function-related rules
- If token is an identifier and the next token is `(`:
  - If identifier is in the `functionDefs` set (pre-scanned): treat as operand (function definition)
  - Else treat as operator (function call)
- Special rule: if identifier is `main` and next token is `(`: treat `main` as operator
- Function pointer call pattern `(*funcPtr)()`:
  - If not a declaration line and the sequence is `(`, `*`, `<identifier>`, `)`, `(` — then `<identifier>` is treated as operator
- Any other identifiers are operands.

4.6 Syntactic operator membership
- If a token is in `SYNTACTIC_OPERATORS` (keywords/symbols/preprocessor directives), classify as operator immediately.

4.7 Line-by-line accounting
- For each line, the arrays `operators[]` and `operands[]` are recorded, with counts per line and appended to global totals.

---

## 5) Potential vocabulary (n1* and n2*)
Given the inclusive model:
- Count occurrences of all collected operators and operands across the entire file.
- `n1*` = number of operator tokens that occur exactly once.
- `n2*` = number of operand tokens that occur exactly once.
- Also returned as sets: `n1_star_set[]`, `n2_star_set[]`.

---

## 6) Metrics and formulas
Let `n1, n2` be the counts of distinct operators/operands; `N1, N2` be the total counts.

- Vocabulary: $\;\mathbf{V} = n_1 + n_2$
- Length: $\;\mathbf{N} = N_1 + N_2$
- Calculated length: $\;\hat{N} = n_1\,\log_2(n_1) + n_2\,\log_2(n_2)$
- Volume: $\;\mathbf{V_{ol}} = N \cdot \log_2(V)$
- Difficulty: $\;\mathbf{D} = \begin{cases} \dfrac{n_1}{2} \cdot \dfrac{N_2}{n_2}, & n_2>0 \\ 0, & n_2=0 \end{cases}$
- Program level: $\;\mathbf{L'} = \begin{cases} \dfrac{1}{D}, & D>0 \\ 0, & D=0 \end{cases}$
- Effort: $\;\mathbf{E} = D \cdot V_{ol}$
- Time: $\;\mathbf{T} = \dfrac{E}{18}$ seconds
- Bugs (delivered defects): $\;\mathbf{B} = \dfrac{E^{2/3}}{3000}$

Potential measures (inclusive interpretation here):
- Potential vocabulary: $\;V^* = n_1^* + n_2^*$
- Potential volume: $\;V_{ol}^* = V^* \cdot \log_2(V^*)$ if $V^*>0$, else 0
- Intelligence content: $\;I = L' \cdot V_{ol}$
- Language level: $\;\Lambda = (L')^2 \cdot V_{ol}$
- True program level: $\;\mathrm{TPL} = \begin{cases} \dfrac{V_{ol}^*}{V_{ol}}, & V_{ol}>0 \\ 0, & \text{otherwise} \end{cases}$

Edge case: If `N == 0` (no tokens), all metrics are returned as zero.

---

## 7) Output structures
- `LineAnalysis` per line:
```ts
{
  lineNumber: number;
  lineContent: string;
  operators: string[];
  operands: string[];
  operatorCount: number;
  operandCount: number;
}
```
- `distinctTokens`:
```ts
{
  n1_set: string[];       // distinct operators
  n2_set: string[];       // distinct operands
  n1_star_set: string[];  // operators that occur once
  n2_star_set: string[];  // operands that occur once
}
```
- `metrics` includes: `n1, n2, N1, N2, n1_star, n2_star, vocabulary, length, calculatedLength, volume, difficulty, effort, time, bugs, programLevel, potentialVolume, intelligenceContent, languageLevel, trueProgramLevel`.

---

## 8) Worked examples (reflecting implementation)

8.1 `#include <stdio.h>`
- Operators: `#include`, `<`, `>`
- Operands: `stdio.h`

8.2 String with escapes
```c
printf("Hello\nWorld\t%d\n", 42);
```
- Operators: `printf`, `(`, `"`, `\n`, `\t`, `%d`, `,`, `)`, `"`
- Operands: `HelloWorld`, `42`

8.3 Function definition vs call
```c
void helper(int x) { return; }
helper(5);
```
- `helper` in definition → operand
- `helper` in call → operator

8.4 Function pointer call
```c
void (*fp)(int);
(*fp)(42);
```
- `fp` (in `(*fp)()`) → operator

8.5 `main` special rule
```c
int main() { return 0; }
```
- `main` → operator

---

## 9) Edge cases handled
- Empty input, comments-only, whitespace-only → zero metrics
- Multiple statements per line
- Nested control structures and complex expressions
- Line continuation in preprocessor macros (`\\`)
- Distinguishing declarations from calls for function pointers

---

## 10) Known simplifications/limits (syntactic model)
- The classifier is syntactic (token-based), not a full C parser; complex typedef cascades or macro expansions are not resolved.
- Function definition regex uses common C forms and may not catch all exotic declarations.
- String content is reduced to a single operand after removing escapes/format tokens (granularity trade-off by design).

---

## 11) How to run and inspect
- Programmatic entry: `calculateHalsteadMetrics(code, 'syntactic')`
- Returns `{ metrics, lineByLine, distinctTokens }` or `{ error }`
- For quick validation, see `test-edge-cases.js` (44 edge cases)

