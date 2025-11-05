# Additional Metrics – Worked Example (ct2test.c)

This document shows, step by step, how CodeClarity computes the four additional metrics for the provided program `ct2test.c`.

> Source (17 lines):
```c
#include <stdio.h>

// Note: Use main as operator
int main() {
    int num1, num2, max;
    printf("Enter two positive integers: ");
    scanf("%d", &num1, &num2);
    max = (num1 > num2)? num1 : num2;
    while (1) {
        if (max % num1 == 0 && max % num2 == 0) {
            printf("The LCM of %d and %d is %d.\n", num1, num2, max);
            break;
        }
        ++max;
    }
    return 0;
}
```

---

## 1) Lines of Code (LOC)

We classify each line as Code, Comment-only, Blank, or Mixed. The algorithm tracks multi-line comments, single-line `//`, and code on either side of comments.

Line-by-line categories

| Line | Content (abridged) | Category |
|-----:|---------------------|----------|
| 1 | `#include <stdio.h>` | Code |
| 2 | (empty) | Blank |
| 3 | `// Note: ...` | Comment |
| 4 | `int main() {` | Code |
| 5 | `int num1, num2, max;` | Code |
| 6 | `printf(...)` | Code |
| 7 | `scanf(...)` | Code |
| 8 | `max = (num1 > num2)? ...` | Code |
| 9 | `while (1) {` | Code |
| 10 | `if (max % ... && ...) {` | Code |
| 11 | `printf(...)` | Code |
| 12 | `break;` | Code |
| 13 | `}` | Code |
| 14 | `++max;` | Code |
| 15 | `}` | Code |
| 16 | `return 0;` | Code |
| 17 | `}` | Code |

Computed metrics
- Total Lines: 17
- Code Lines: 15
- Comment Lines: 1
- Blank Lines: 1
- Mixed Lines: 0
- Pure Code Lines: 15
- Comment Density: (1 + 0) / 17 × 100 = 5.88%

Notes
- Preprocessor lines (e.g., `#include`) are treated as visible code in LOC.
- Mixed lines are lines that contain code and an inline comment on the same line (none here).

---

## 2) Cyclomatic Complexity (McCabe)

We use the standard simplified rule: Complexity M = Decision Points + 1. Decision points are `if`, `for`, `while`, `case`, logical `&&` and `||` inside conditions, and the ternary operator `?:`.

Decision points found
- `while (1)` → +1
- `if ( ... )` → +1
- `&&` in `if ( ... && ... )` → +1
- Ternary `?:` in `max = (num1 > num2) ? num1 : num2;` → +1

Calculation
- Decision Points = 4
- Cyclomatic Complexity M = 4 + 1 = 5
- Independent Paths = 5 (equals M)
- Recommended Minimum Tests = 5
- Risk Level: Low (M ≤ 10)

CFG cross-check
- A control-flow graph (CFG) was generated for this function.
- Counts: Nodes N = 13, Edges E = 16, Components P = 1, so M = E − N + 2P = 16 − 13 + 2 = 5.
- Artifacts:
  - DOT: `docs/cfg/ct2test-cfg.dot`
  - JSON: `docs/cfg/ct2test-cfg.json`

---

## 3) Nesting Depth

The nesting scanner increments on `{`, `(`, `[` and decrements on their closes. It records per-line depth (excluding lines that are only `{` or `}`) and tracks the maximum depth reached anywhere in the file.

Highlights from this file
- Depth rises to 1 after `main`'s `{`.
- Inside `while` and `if` blocks it reaches 2, and within the `printf(...)` line nested inside `if`, the temporary parenthesis raises peak depth to 3.

Computed metrics
- Maximum Depth: 3 → Assessment: Moderate
- Average Depth: ≈ 1.17 (sum of depths across 12 counted lines ÷ 12)
- Depth Distribution (approx.): many lines at depth 1, some at 2, few at 0; peak depth observed 3
- Deeply Nested Blocks (> 4): 0

Notes
- Parentheses temporarily increase depth when encountered; the algorithm updates the peak even if depth later returns on the same line (conservative but informative).

---

## 4) Function Coupling

The coupling analyzer:
1) Detects function definitions (`funcName(...) {`) → here only `main`.
2) Tracks which function we are inside by counting braces.
3) Records each function call it sees as `caller → callee` (function name followed by `(`).

Observed calls in `main`
- `printf(...)` (twice)
- `scanf(...)` (once)

Computed metrics
- Total Functions: 1 (user-defined)
- Function Calls: 3 (printf×2, scanf×1)
- Unique Functions Called: 2 (printf, scanf)
- Average Coupling: 3 / 1 = 3.00 → Level: Moderate
- Max Coupling: 2 (most calls to a single function: `printf`)
- Coupling Density: 2 / 1 = 2.00
- Call Graph (by defined function):
  - `main` → [printf, scanf, printf]

Notes
- Calls to library functions (e.g., `printf`, `scanf`) are included in counts; only user-defined functions are counted in "Total Functions" (hence density can exceed 1).
- Only calls inside function bodies are tracked (global-scope calls ignored).

---

## Summary

For `ct2test.c`:
- LOC → code:15, comments:1, blank:1, density:5.88%
- Cyclomatic → M=5 (DP=4), Low risk, 5 test cases
- Nesting → maxDepth=3, avg≈1.17, Moderate complexity, 0 deeply nested blocks
- Coupling → totalFunctions=1, calls=3, unique=2, avg=3.00 (Moderate), max=2, density=2.00

These numbers are produced directly from the exact code string you analyze in the app and match the CFG validation (see DOT/JSON in `docs/cfg`).
