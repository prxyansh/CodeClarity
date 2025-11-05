# Algorithmic Model - Implementation Documentation

## Overview

This document describes the **algorithmic model** implementation for Halstead metrics calculation in CodeClarity. This model is based on the "Definitive Rule Set for Halstead Token Classification in ANSI C: An Implementation Guide" (PDF specification).

## Core Philosophy

The algorithmic model focuses on **executable code only**, ignoring:
1. All preprocessor directives (`#include`, `#define`, etc.)
2. All comments (single-line `//` and multi-line `/* */`)
3. Pure declarations without initialization
4. Function signatures (return type, function name, parameters)

**Key Principle:** "Halstead's metrics are intended to measure the complexity of the implemented algorithm, not the data structures it is defined upon." (PDF Section 4.5)

## Classification Rules

### Operators

Operators represent actions, manipulations of data, or control flow points.

#### Symbolic Operators
- **Arithmetic:** `+`, `-`, `*`, `/`, `%`
- **Logical:** `&&`, `||`, `!`
- **Bitwise:** `&`, `|`, `^`, `~`, `<<`, `>>`
- **Assignment:** `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=`
- **Relational:** `==`, `!=`, `>`, `<`, `>=`, `<=`
- **Increment/Decrement:** `++`, `--`
- **Other:** `?`, `:`, `,`, `->`, `;`

#### Control Flow Keywords
`if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`, `return`

#### Storage Class Specifiers & Type Qualifiers
`auto`, `extern`, `register`, `static`, `typedef`, `const`, `volatile`

#### Special Operators
- **sizeof:** Always an operator
- **Matched Pairs:** `()`, `{}`, `[]` each count as **ONE** operator (not individual symbols)
- **Function Calls:** Function name is an operator + `()` is a separate operator

### Operands

Operands represent data, data values, or data containers.

#### Identifiers
- Variable names (local, global, static)
- Function parameters
- struct/union members
- Scope determines uniqueness

#### Constants & Literals
- Integer constants: `42`, `0x2A`, `052`, `100L`
- Floating-point constants: `3.14`, `1.5e-2`, `0.1f`
- Character constants: `'A'`, `'\n'`
- String literals: `"Hello"`, `"%d"`

#### Labels
`goto` statement targets

## Critical Distinctions from Syntactic Model

### 1. Preprocessor Directives (Completely Ignored)
```c
#include <stdio.h>  // IGNORED - not counted
#define MAX 100     // IGNORED - not counted
```

### 2. Pure Declarations (Completely Ignored)
```c
int x, y, z;  // IGNORED - entire line not counted
```

**Rationale:** Defines data containers but does not represent executable steps.

### 3. Function Signatures (Only `{` Counted)
```c
int sort (int x[], int n) {  // Only {} counted as operator
    // Function body counted from here
}
```

**What's Ignored:**
- Return type (`int`)
- Function name (`sort`)
- Parameter types and names (`int x[]`, `int n`)
- Parentheses around parameters

**What's Counted:**
- Opening brace `{` (counted as one `{}` operator)

### 4. Declaration with Initialization (Type Ignored)
```c
int x = 10;  // Count: x (operand), = (operator), 10 (operand)
             // Ignore: int (type specifier)
```

### 5. Matched Pairs Count as ONE
```c
if (condition) {  // () is ONE operator, {} is ONE operator
    statements
}

array[index]  // [] is ONE operator
```

## Worked Example: The `sort` Function

### Code
```c
int sort (int x[ ], int n) {
int i, j, save, im1;
if (n < 2) return 1;
for (i=2; i<=n; i++) {
im1=i-1;
for (j=1; j<=im1; j++)
if (x[i] < x[j]) {
save = x[i];
x[i] = x[j];
x[j] = save;
}
}
return 0;
}
```

### Line-by-Line Analysis

**Line 2:** `int sort (int x[ ], int n) {`
- **Counted:** `{}` (1 operator)
- **Ignored:** `int`, `sort`, `int`, `x`, `[]`, `,`, `int`, `n`
- **Reason:** Function signature ignored except opening brace

**Line 3:** `int i, j, save, im1;`
- **Counted:** NOTHING
- **Reason:** Pure declaration, completely ignored

**Line 4:** `if (n < 2) return 1;`
- **Operators:** `if`, `()`, `<`, `return`, `;` (5 operators)
- **Operands:** `n`, `2`, `1` (3 operands)

**Line 5:** `for (i=2; i<=n; i++) {`
- **Operators:** `for`, `()`, `=`, `;`, `<=`, `;`, `++`, `{}` (8 operators)
- **Operands:** `i`, `2`, `i`, `n`, `i` (5 operands, `i` appears 3 times)

**Line 6:** `im1=i-1;`
- **Operators:** `=`, `-`, `;` (3 operators)
- **Operands:** `im1`, `i`, `1` (3 operands)

**Line 7:** `for (j=1; j<=im1; j++)`
- **Operators:** `for`, `()`, `=`, `;`, `<=`, `;`, `++` (7 operators)
- **Operands:** `j`, `1`, `j`, `im1`, `j` (5 operands)

**Line 8:** `if (x[i] < x[j]) {`
- **Operators:** `if`, `()`, `[]`, `<`, `[]`, `{}` (6 operators)
- **Operands:** `x`, `i`, `x`, `j` (4 operands)

**Line 9:** `save = x[i];`
- **Operators:** `=`, `[]`, `;` (3 operators)
- **Operands:** `save`, `x`, `i` (3 operands)

**Line 10:** `x[i] = x[j];`
- **Operators:** `[]`, `=`, `[]`, `;` (4 operators)
- **Operands:** `x`, `i`, `x`, `j` (4 operands)

**Line 11:** `x[j] = save;`
- **Operators:** `[]`, `=`, `;` (3 operators)
- **Operands:** `x`, `j`, `save` (3 operands)

**Line 14:** `return 0;`
- **Operators:** `return`, `;` (2 operators)
- **Operands:** `0` (1 operand)

### Final Counts

**Distinct Operators (n1 = 12):**
`{}`, `if`, `()`, `<`, `return`, `;`, `for`, `=`, `<=`, `++`, `-`, `[]`

**Distinct Operands (n2 = 9):**
`n`, `2`, `1`, `i`, `im1`, `j`, `x`, `save`, `0`

**Total Operators (N1 = 42):**
| Operator | Count |
|----------|-------|
| `{}`     | 3     |
| `if`     | 2     |
| `()`     | 4     |
| `<`      | 2     |
| `return` | 2     |
| `;`      | 10    |
| `for`    | 2     |
| `=`      | 6     |
| `<=`     | 2     |
| `++`     | 2     |
| `-`      | 1     |
| `[]`     | 6     |
| **Total**| **42**|

**Total Operands (N2 = 31):**
| Operand | Count |
|---------|-------|
| `n`     | 2     |
| `2`     | 2     |
| `1`     | 3     |
| `i`     | 7     |
| `im1`   | 2     |
| `j`     | 6     |
| `x`     | 6     |
| `save`  | 2     |
| `0`     | 1     |
| **Total**| **31**|

### Derived Metrics

Given n1=12, n2=9, N1=42, N2=31:

- **Vocabulary (n):** n1 + n2 = 12 + 9 = **21**
- **Program Length (N):** N1 + N2 = 42 + 31 = **73**
- **Calculated Length (N̂):** n1 × log₂(n1) + n2 × log₂(n2) = 12 × 3.58 + 9 × 3.17 ≈ **71.53**
- **Volume (V):** N × log₂(n) = 73 × log₂(21) ≈ **321.05**
- **Difficulty (D):** (n1 / 2) × (N2 / n2) = (12 / 2) × (31 / 9) ≈ **20.67**
- **Effort (E):** D × V ≈ 20.67 × 321.05 ≈ **6636.09**
- **Time (T):** E / 18 ≈ 6636.09 / 18 ≈ **368.67 seconds**
- **Bugs (B):** E^(2/3) / 3000 ≈ **0.11**

## Implementation Notes

### PDF Discrepancy
The PDF specification (Section 5.3) contains arithmetic errors in its summary:
- **PDF Claims:** N1 = 39, N2 = 30
- **Actual (from Table 2):** N1 = 42, N2 = 31

Our implementation matches the detailed line-by-line analysis (Table 2), which is correct. The summary miscounted semicolons and the operand `1`.

### Key Implementation Challenges

1. **Function Signature Detection**
   ```typescript
   const funcSigMatch = trimmedLine.match(/^(?:unsigned\s+|const\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+)\s+[a-zA-Z_]\w*\s*\(/);
   ```

2. **Pure Declaration Detection**
   ```typescript
   const isPureDeclaration = /^\s*(?:extern\s+|static\s+|const\s+|auto\s+|register\s+)?(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+|union\s+\w+|enum\s+\w+)\s+[a-zA-Z_]\w*(?:\s*,\s*[a-zA-Z_]\w*)*\s*;\s*$/.test(trimmedLine);
   ```

3. **Matched Pair Handling**
   - When `(` is encountered after control keywords (`if`, `for`, `while`, etc.), count `()` as ONE operator
   - Process tokens inside the parentheses/brackets normally
   - Skip closing symbols (already counted)

4. **Declaration with Initialization**
   - Detect pattern: `type variable = value`
   - Skip type specifier(s)
   - Count variable, `=`, and value

## Testing

The `test-algorithmic-model.js` file validates the implementation against the PDF's `sort` function example. All tests pass, confirming correct implementation of:
- ✅ Distinct operator count (n1 = 12)
- ✅ Distinct operand count (n2 = 9)
- ✅ Total operator count (N1 = 42, per Table 2)
- ✅ Total operand count (N2 = 31, per Table 2)

## References

- PDF Specification: "A Definitive Rule Set for Halstead Token Classification in ANSI C: An Implementation Guide"
- Implementation: `src/lib/halstead.ts` → `algorithmicHalsteadAnalysis()` function
- Test Suite: `test-algorithmic-model.js`
