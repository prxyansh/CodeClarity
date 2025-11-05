# Additional Complexity Metrics Documentation

This document describes the implementation of four additional code complexity metrics that complement the Halstead metrics in CodeClarity.

## Table of Contents
1. [Lines of Code (LOC)](#lines-of-code-loc)
2. [Cyclomatic Complexity](#cyclomatic-complexity-mccabe)
3. [Nesting Depth](#nesting-depth-analysis)
4. [Function Coupling](#function-coupling)

---

## Lines of Code (LOC)

### Overview
Lines of Code metrics categorize each line in the source file to provide insights into code maintainability and documentation quality.

### Metrics Calculated

| Metric | Description | Formula |
|--------|-------------|---------|
| **Total Lines** | Complete line count in file | All lines including blank |
| **Code Lines** | Lines containing executable code | Includes mixed code+comment lines |
| **Comment Lines** | Lines with only comments | Single-line (`//`) and multi-line (`/* */`) |
| **Blank Lines** | Empty lines | Lines with only whitespace |
| **Mixed Lines** | Lines with both code and comments | `int x = 5; // comment` |
| **Pure Code Lines** | Code without inline comments | Code Lines - Mixed Lines |
| **Comment Density** | Percentage of commented lines | `(Comment Lines + Mixed Lines) / Total Lines × 100` |

### Algorithm

```typescript
function calculateLOC(code: string): LOCMetrics {
  1. Split code into lines
  2. Track multi-line comment state
  3. For each line:
     - Check if blank → blankLines++
     - Check for /* ... */ markers → hasComment = true
     - Check for // → hasComment = true
     - Check for code (non-comment content) → hasCode = true
     - Categorize based on hasCode and hasComment flags
  4. Calculate derived metrics (pure code, density)
}
```

### Interpretation

**Comment Density Guidelines:**
- **< 10%**: Under-documented, may need more comments
- **10-30%**: Well-documented, good balance
- **30-50%**: Heavily documented, possibly over-commented
- **> 50%**: Excessive comments, may obscure code

**Code-to-Total Ratio:**
- High ratio (> 70%): Dense code, may need refactoring
- Medium ratio (40-70%): Balanced
- Low ratio (< 40%): Well-spaced with documentation

### Example

```c
// Example.c
#include <stdio.h>  // Line 2: Mixed (code + comment)

int main() {        // Line 4: Pure code
    /* Multi-line
       comment */   // Lines 5-6: Comment lines
    int x = 10;     // Line 7: Pure code
    
    return 0;       // Line 9: Pure code (blank line 8)
}
```

**Metrics:**
- Total Lines: 10
- Code Lines: 4 (lines 2, 4, 7, 9)
- Comment Lines: 2 (lines 5, 6)
- Blank Lines: 2 (lines 3, 8)
- Mixed Lines: 1 (line 2)
- Pure Code Lines: 3
- Comment Density: 30%

---

## Cyclomatic Complexity (McCabe)

### Overview
McCabe's Cyclomatic Complexity measures the number of linearly independent paths through a program's source code. It quantifies the complexity of decision-making logic.

### Formula

**Full Formula:**
```
M = E - N + 2P
```
Where:
- E = Number of edges in control flow graph
- N = Number of nodes
- P = Number of connected components (usually 1)

**Simplified Formula (used in implementation):**
```
M = Decision Points + 1
```

### Decision Points Counted

| Construct | Decision Points | Example |
|-----------|----------------|---------|
| **if** | +1 | `if (x > 0)` |
| **else if** | +1 | `else if (x < 0)` |
| **for** | +1 | `for (int i = 0; i < n; i++)` |
| **while** | +1 | `while (condition)` |
| **case** | +1 per case | `case 1:`, `case 2:` |
| **&&** (logical AND) | +1 | `if (x > 0 && y < 10)` |
| **\|\|** (logical OR) | +1 | `if (x > 0 \|\| y < 0)` |
| **? :** (ternary) | +1 | `result = (x > 0) ? 1 : 0` |

### Algorithm

```typescript
function calculateCyclomaticComplexity(code: string): CyclomaticMetrics {
  1. Remove comments and string literals (avoid false positives)
  2. Count control flow keywords: if, for, while, case
  3. Count logical operators: &&, ||
  4. Count ternary operators: ?
  5. Calculate: M = total_decision_points + 1
  6. Determine risk level based on M
}
```

### Metrics Calculated

- **Complexity Score (M)**: The cyclomatic complexity number
- **Decision Points**: Raw count of decision constructs
- **Independent Paths**: Number of linearly independent paths (equals M)
- **Test Cases**: Minimum recommended test cases (equals M)
- **Risk Level**: Qualitative assessment

### Risk Assessment

| Complexity | Risk Level | Characteristics | Action |
|------------|-----------|----------------|--------|
| 1-10 | **Low** | Simple, easy to test | No action needed |
| 11-20 | **Moderate** | More complex, manageable | Monitor complexity |
| 21-50 | **High** | Complex, hard to maintain | Consider refactoring |
| 50+ | **Very High** | Very complex, error-prone | **Refactoring required** |

### Example

```c
int processData(int x, int y) {
    if (x > 0) {                    // +1 (if)
        for (int i = 0; i < 10; i++) {  // +1 (for)
            if (i % 2 == 0 && i < 5) {  // +1 (if) +1 (&&)
                printf("Even");
            }
        }
    } else if (x < 0) {             // +1 (else if)
        while (y > 0) {             // +1 (while)
            y--;
        }
    }
    
    switch (x) {
        case 1:                     // +1 (case)
            return 1;
        case 2:                     // +1 (case)
            return 2;
        default:
            return 0;
    }
}
```

**Calculation:**
- Decision Points: 9 (if + for + if + && + else if + while + case + case)
- Complexity M = 9 + 1 = **10**
- Risk Level: **Low**
- Recommended Tests: **10**

### Testing Strategy

For M = 10, you need **at least 10 test cases** to achieve 100% branch coverage:
1. x > 0, loop runs, i even and < 5
2. x > 0, loop runs, i even and >= 5
3. x > 0, loop runs, i odd
4. x > 0, loop doesn't run
5. x < 0, while loop runs
6. x < 0, while loop doesn't run
7. x == 1 (switch case)
8. x == 2 (switch case)
9. x == other (default)
10. Early returns/exits

---

## Nesting Depth Analysis

### Overview
Nesting Depth measures how deeply control structures (braces, loops, conditionals) are nested within each other. Deep nesting reduces code readability and maintainability.

### Metrics Calculated

| Metric | Description |
|--------|-------------|
| **Maximum Depth** | Highest nesting level reached |
| **Average Depth** | Mean nesting level across all code lines |
| **Depth Distribution** | Count of lines at each depth level |
| **Deeply Nested Blocks** | Lines with depth > 4 (problematic) |
| **Complexity Assessment** | Qualitative rating |

### Algorithm

```typescript
function calculateNestingDepth(code: string): NestingMetrics {
  1. Remove comments and string literals
  2. Initialize currentDepth = 0
  3. For each line:
     - For each character:
       - If '{', '(', '[' → increment currentDepth
       - If '}', ')', ']' → decrement currentDepth
     - Record depth for this line
     - Track max depth and accumulate for average
  4. Build distribution histogram
  5. Count deeply nested blocks (depth > 4)
}
```

### Complexity Assessment

| Max Depth | Assessment | Characteristics |
|-----------|-----------|----------------|
| 0-2 | **Simple** | Flat structure, easy to understand |
| 3-4 | **Moderate** | Some nesting, acceptable |
| 5-6 | **Complex** | Deep nesting, harder to follow |
| 7+ | **Very Complex** | **Refactoring recommended** |

### Best Practices

**Rule of Thumb:** Keep nesting depth ≤ 4 levels

**Why Deep Nesting is Problematic:**
1. **Cognitive Load**: Hard to track multiple context levels
2. **Error-Prone**: More likely to have logic errors
3. **Testing Difficulty**: Exponential growth in test cases
4. **Maintenance**: Changes ripple through nested layers

### Refactoring Strategies

**1. Extract Method:**
```c
// Before (depth 5)
if (a) {
    if (b) {
        if (c) {
            if (d) {
                // deep code
            }
        }
    }
}

// After (depth 2)
if (a && b && c && d) {
    processDeepLogic();  // Extracted to separate function
}
```

**2. Early Returns (Guard Clauses):**
```c
// Before (depth 3)
int process(int x) {
    if (x > 0) {
        if (x < 100) {
            // main logic
        }
    }
}

// After (depth 1)
int process(int x) {
    if (x <= 0) return -1;  // Guard clause
    if (x >= 100) return -1; // Guard clause
    // main logic
}
```

**3. Replace Nested Conditionals with Strategy Pattern:**
Use function pointers or switch statements to reduce nesting.

### Example

```c
int deeplyNested(int x) {              // Depth 0
    if (x > 0) {                       // Depth 1
        for (int i = 0; i < x; i++) {  // Depth 2
            if (i % 2 == 0) {          // Depth 3
                for (int j = 0; j < i; j++) {  // Depth 4
                    if (j > 0) {       // Depth 5 (Very Complex!)
                        printf("Deep");
                    }
                }
            }
        }
    }
    return x;
}
```

**Metrics:**
- Maximum Depth: **5**
- Complexity: **Very Complex**
- Deeply Nested Blocks: 3 lines (depth > 4)
- **Recommendation:** Extract inner loop logic to separate function

---

## Function Coupling

### Overview
Function Coupling measures the degree of interdependence between functions. It analyzes how functions call each other to assess modularity and maintainability.

### Metrics Calculated

| Metric | Description | Formula |
|--------|-------------|---------|
| **Total Functions** | Number of function definitions | Count of `funcName(params) {` |
| **Function Calls** | Total function call instances | All calls to any function |
| **Unique Functions Called** | Distinct functions invoked | Unique set of called functions |
| **Average Coupling** | Mean calls per function | Function Calls / Total Functions |
| **Max Coupling** | Most frequently called function | Max(call counts) |
| **Coupling Density** | Ratio of unique calls to functions | Unique Calls / Total Functions |
| **Coupling Level** | Qualitative assessment | Based on average coupling |

### Algorithm

```typescript
function calculateFunctionCoupling(code: string): CouplingMetrics {
  1. Remove comments and strings
  2. Find all function definitions: `funcName(params) {`
  3. Track which function we're currently inside (scope)
  4. For each function call:
     - Record: currentFunction → calledFunction
     - Build call graph
  5. Calculate metrics from call graph
  6. Assess coupling level
}
```

### Coupling Levels

| Avg Coupling | Level | Characteristics | Action |
|--------------|-------|----------------|--------|
| 0-2 | **Loose** | Good modularity, independent | Ideal |
| 3-5 | **Moderate** | Some dependencies, manageable | Acceptable |
| 6-10 | **Tight** | High interdependence | Review design |
| 10+ | **Very Tight** | Excessive dependencies | **Refactoring needed** |

### Types of Coupling (Ranked Best to Worst)

1. **No Coupling**: Independent functions (coupling = 0)
2. **Data Coupling**: Functions pass simple data parameters
3. **Stamp Coupling**: Functions pass data structures
4. **Control Coupling**: One function controls flow of another
5. **Common Coupling**: Functions share global data
6. **Content Coupling**: One function modifies another's internals

*Note: CodeClarity measures coupling quantity, not type. Type assessment requires deeper semantic analysis.*

### Function Call Graph

The implementation builds a directed graph showing caller → callee relationships:

```
add() → no external calls
multiply() → no external calls
calculate() → add, multiply
main() → calculate, printf
```

### Example

```c
int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}

int calculate(int x, int y) {
    int sum = add(x, y);           // Calls add
    int product = multiply(x, y);   // Calls multiply
    return add(sum, product);       // Calls add again
}

int main() {
    int result = calculate(5, 10);  // Calls calculate
    printf("%d", result);           // Calls printf
    return 0;
}
```

**Metrics:**
- Total Functions: **4** (add, multiply, calculate, main)
- Function Calls: **5** (add×2, multiply×1, calculate×1, printf×1)
- Unique Functions Called: **4**
- Average Coupling: **1.25** calls/function
- Max Coupling: **2** (add called twice)
- Coupling Density: **1.0**
- Coupling Level: **Loose**

**Call Graph:**
```
add       → []
multiply  → []
calculate → [add, multiply]
main      → [calculate, printf]
```

### Benefits of Loose Coupling

1. **Testability**: Functions can be tested independently
2. **Reusability**: Functions can be used in different contexts
3. **Maintainability**: Changes localized to single functions
4. **Parallel Development**: Teams can work on different functions
5. **Reliability**: Failures isolated to specific functions

### Refactoring Tight Coupling

**Strategy 1: Dependency Injection**
```c
// Before: Tight coupling
int process() {
    int data = getData();  // Directly calls getData
    return transform(data);
}

// After: Loose coupling via parameters
int process(int data) {  // Data injected as parameter
    return transform(data);
}
```

**Strategy 2: Interfaces/Function Pointers**
```c
// Before: Direct calls to specific implementations
int process() {
    logToFile();
    logToConsole();
    logToNetwork();
}

// After: Generic interface
typedef void (*Logger)(const char*);

int process(Logger log) {
    log("Message");  // Calls whatever logger is provided
}
```

**Strategy 3: Extract Common Logic**
```c
// Before: Multiple functions with duplicated calls
int funcA() { helper1(); helper2(); /* logic */ }
int funcB() { helper1(); helper2(); /* logic */ }

// After: Extract common pattern
int commonSetup() { helper1(); helper2(); }
int funcA() { commonSetup(); /* logic */ }
int funcB() { commonSetup(); /* logic */ }
```

---

## Integration with Halstead Metrics

These four metrics complement Halstead metrics by providing orthogonal views of code complexity:

| Metric Category | What It Measures | Best For |
|-----------------|------------------|----------|
| **Halstead** | Algorithm complexity, information content | Understanding cognitive load |
| **LOC** | Code size and documentation | Estimating effort, maintainability |
| **Cyclomatic** | Decision complexity, testability | Test planning, risk assessment |
| **Nesting** | Structural complexity, readability | Code review, refactoring priority |
| **Coupling** | Module dependencies, cohesion | Architecture quality, modularity |

### Unified Complexity Assessment

Use all metrics together for comprehensive code quality assessment:

```
High Quality Code:
  ✓ Low Halstead Difficulty (< 20)
  ✓ Good Comment Density (15-25%)
  ✓ Low Cyclomatic Complexity (< 10)
  ✓ Shallow Nesting (≤ 3)
  ✓ Loose Coupling (< 3)

Low Quality Code:
  ✗ High Halstead Effort (> 10,000)
  ✗ Poor Comment Density (< 5% or > 40%)
  ✗ High Cyclomatic Complexity (> 20)
  ✗ Deep Nesting (> 5)
  ✗ Tight Coupling (> 10)
```

---

## Implementation Notes

### Accuracy Considerations

1. **LOC**: Handles multi-line comments and mixed lines correctly
2. **Cyclomatic**: Simplified formula may differ slightly from precise control flow graph analysis
3. **Nesting**: Counts all brace types `{}`, `()`, `[]` - may overcount in some edge cases
4. **Coupling**: Basic scope tracking - may miss complex scoping scenarios

### Limitations

- **Preprocessing**: Macros and preprocessor conditionals are not evaluated
- **Function Pointers**: May not track all indirect calls
- **External Functions**: Library function calls counted but not analyzed
- **Inline Functions**: Treated as separate functions even if inlined by compiler

### Future Enhancements

- [ ] Per-function metrics (individual Halstead, Cyclomatic for each function)
- [ ] Control flow graph visualization
- [ ] Coupling type classification (data/stamp/control/common)
- [ ] Fan-in/Fan-out analysis
- [ ] Maintainability Index calculation
- [ ] Aggregated project-level metrics

---

## References

1. **McCabe, T. J.** (1976). "A Complexity Measure". *IEEE Transactions on Software Engineering*. SE-2 (4): 308–320.
2. **Halstead, Maurice H.** (1977). *Elements of Software Science*. Elsevier.
3. **Martin, Robert C.** (2008). *Clean Code: A Handbook of Agile Software Craftsmanship*. Prentice Hall.
4. **IEEE Standard 1061** (1998). *IEEE Standard for a Software Quality Metrics Methodology*.

---

**Document Version:** 1.0  
**Last Updated:** January 2025  
**Project:** CodeClarity - C Source Code Complexity Analyzer
