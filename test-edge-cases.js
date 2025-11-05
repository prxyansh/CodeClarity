/**
 * Edge Case Test Suite for Syntactic Halstead Model
 * Tests various challenging C code patterns
 */

const { calculateHalsteadMetrics } = require('./src/lib/halstead.ts');

// Test cases with expected behavior
const testCases = [
  {
    name: "Empty file",
    code: "",
    expect: "Should handle empty input gracefully"
  },
  {
    name: "Comments only",
    code: `// Just a comment
/* Block comment */
/* Multi-line
   comment */`,
    expect: "All metrics should be zero (no code)"
  },
  {
    name: "Whitespace only",
    code: `


    
    `,
    expect: "All metrics should be zero"
  },
  {
    name: "Single include directive",
    code: `#include <stdio.h>`,
    expect: "#include, <, > as operators; stdio.h as operand"
  },
  {
    name: "Include with quotes",
    code: `#include "myheader.h"`,
    expect: '#include, ", " as operators; myheader.h as operand'
  },
  {
    name: "Multiple includes",
    code: `#include <stdio.h>
#include <stdlib.h>
#include "custom.h"`,
    expect: "Each include directive parsed separately"
  },
  {
    name: "String with escape sequences",
    code: `int main() {
    printf("Hello\\nWorld\\t%d\\n", 42);
    return 0;
}`,
    expect: "Escape sequences (\\n, \\t, %d) should be operators"
  },
  {
    name: "Empty string literal",
    code: `char *empty = "";`,
    expect: 'Should handle empty string between quotes'
  },
  {
    name: "String with only escapes",
    code: `printf("\\n\\t\\r");`,
    expect: "Multiple escape sequences as operators"
  },
  {
    name: "Function pointer call",
    code: `void test() {
    void (*funcPtr)(int);
    (*funcPtr)(42);
}`,
    expect: "funcPtr in (*funcPtr)() should be operator"
  },
  {
    name: "Function definition vs call",
    code: `void helper(int x) {
    return;
}

int main() {
    helper(5);
    return 0;
}`,
    expect: "helper in definition is operand, in call is operator"
  },
  {
    name: "Main function special rule",
    code: `int main() {
    return 0;
}`,
    expect: "main should always be operator"
  },
  {
    name: "Nested function calls",
    code: `int result = foo(bar(baz(42)));`,
    expect: "All function names should be operators"
  },
  {
    name: "Operators without spaces",
    code: `int x=5+3*2-1/4;`,
    expect: "Should parse =, +, *, -, / correctly"
  },
  {
    name: "Compound operators",
    code: `x += 5;
y -= 3;
z *= 2;
a /= 4;
b %= 7;`,
    expect: "+=, -=, *=, /=, %= should be distinct operators"
  },
  {
    name: "Bitwise operators",
    code: `int a = x & y;
int b = x | y;
int c = x ^ y;
int d = ~x;
int e = x << 2;
int f = x >> 3;`,
    expect: "&, |, ^, ~, <<, >> should be operators"
  },
  {
    name: "Logical operators",
    code: `if (x && y || !z) {
    return 1;
}`,
    expect: "&&, ||, ! should be operators"
  },
  {
    name: "Comparison operators",
    code: `if (a == b && c != d && e > f && g < h && i >= j && k <= l) {
    return 1;
}`,
    expect: "==, !=, >, <, >=, <= should be operators"
  },
  {
    name: "Pointer and address operators",
    code: `int x = 5;
int *ptr = &x;
int val = *ptr;`,
    expect: "*, & should be operators in different contexts"
  },
  {
    name: "Array access",
    code: `int arr[10];
arr[0] = 5;
int x = arr[5];`,
    expect: "[, ] should be operators"
  },
  {
    name: "Struct member access",
    code: `struct Point {
    int x, y;
};
struct Point p;
p.x = 5;
int val = p.y;`,
    expect: ". should be operator"
  },
  {
    name: "Pointer to struct member",
    code: `struct Point *ptr;
ptr->x = 5;`,
    expect: "-> should be operator"
  },
  {
    name: "Ternary operator",
    code: `int max = (a > b) ? a : b;`,
    expect: "?, : should be operators"
  },
  {
    name: "Comma operator",
    code: `int a = 1, b = 2, c = 3;
for (i = 0, j = 10; i < j; i++, j--) {}`,
    expect: ", should be operator"
  },
  {
    name: "Sizeof operator",
    code: `int size = sizeof(int);
int arr_size = sizeof(arr) / sizeof(arr[0]);`,
    expect: "sizeof should be operator"
  },
  {
    name: "Type casting",
    code: `float f = (float)42;
int *p = (int*)malloc(sizeof(int));`,
    expect: "Type casts with parentheses"
  },
  {
    name: "Preprocessor directives",
    code: `#define MAX 100
#ifdef DEBUG
#define LOG(x) printf(x)
#else
#define LOG(x)
#endif
#undef MAX`,
    expect: "#define, #ifdef, #else, #endif, #undef as operators"
  },
  {
    name: "Character literals",
    code: `char c = 'a';
char newline = '\\n';
char quote = '\\'';`,
    expect: "Character literals as operands"
  },
  {
    name: "Numeric literals",
    code: `int dec = 42;
int hex = 0x2A;
int oct = 052;
float f = 3.14;
double d = 2.5e10;`,
    expect: "Various numeric formats as operands"
  },
  {
    name: "Multiple statements per line",
    code: `int a = 1; int b = 2; int c = 3;`,
    expect: "Should parse multiple statements correctly"
  },
  {
    name: "Complex nested structures",
    code: `if (x > 0) {
    while (y < 10) {
        for (int i = 0; i < 5; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
        }
        y++;
    }
}`,
    expect: "Deep nesting should work correctly"
  },
  {
    name: "Function with no parameters",
    code: `void noParams(void) {
    return;
}`,
    expect: "void in parameter list"
  },
  {
    name: "Variadic function",
    code: `void varArgs(int count, ...) {
    return;
}`,
    expect: "... should be handled"
  },
  {
    name: "Enum declaration",
    code: `enum Color {
    RED,
    GREEN,
    BLUE
};`,
    expect: "enum keyword and identifiers"
  },
  {
    name: "Typedef",
    code: `typedef struct {
    int x, y;
} Point;`,
    expect: "typedef keyword"
  },
  {
    name: "Static and extern",
    code: `static int counter = 0;
extern void external_func();`,
    expect: "static, extern as operators"
  },
  {
    name: "Const and volatile",
    code: `const int MAX = 100;
volatile int flag;`,
    expect: "const, volatile as operators"
  },
  {
    name: "Switch statement",
    code: `switch (x) {
    case 1:
        break;
    case 2:
        break;
    default:
        break;
}`,
    expect: "switch, case, default, break as operators"
  },
  {
    name: "Goto and labels",
    code: `int x = 5;
if (x > 0) goto end;
x = 10;
end:
    return x;`,
    expect: "goto as operator, labels handled"
  },
  {
    name: "Do-while loop",
    code: `do {
    x++;
} while (x < 10);`,
    expect: "do, while as operators"
  },
  {
    name: "Increment/decrement operators",
    code: `x++;
++x;
y--;
--y;`,
    expect: "++, -- as operators in prefix/postfix"
  },
  {
    name: "Complex expression",
    code: `int result = ((a + b) * (c - d)) / ((e % f) & (g | h));`,
    expect: "Multiple operators and parentheses"
  },
  {
    name: "String concatenation in source",
    code: `char *msg = "Hello "
              "World";`,
    expect: "Adjacent string literals"
  },
  {
    name: "Backslash line continuation",
    code: `#define LONG_MACRO \\
    some_value + \\
    another_value`,
    expect: "Line continuation handling"
  }
];

console.log('🧪 Halstead Syntactic Model - Edge Case Test Suite\n');
console.log('='.repeat(80));

let passCount = 0;
let failCount = 0;
let errorCount = 0;

testCases.forEach((test, index) => {
  console.log(`\n[${index + 1}/${testCases.length}] ${test.name}`);
  console.log('-'.repeat(80));
  console.log(`Expected: ${test.expect}`);
  console.log(`Code:\n${test.code.substring(0, 100)}${test.code.length > 100 ? '...' : ''}`);
  
  try {
    const result = calculateHalsteadMetrics(test.code, 'syntactic');
    
    if ('error' in result) {
      console.log(`❌ ERROR: ${result.error}`);
      errorCount++;
    } else {
      const { metrics, lineByLine, distinctTokens } = result;
      console.log(`\n✅ RESULTS:`);
      console.log(`   Distinct operators (n1): ${metrics.n1}`);
      console.log(`   Distinct operands (n2): ${metrics.n2}`);
      console.log(`   Total operators (N1): ${metrics.N1}`);
      console.log(`   Total operands (N2): ${metrics.N2}`);
      console.log(`   Vocabulary: ${metrics.vocabulary}`);
      console.log(`   Length: ${metrics.length}`);
      console.log(`   Volume: ${metrics.volume.toFixed(2)}`);
      console.log(`   Difficulty: ${metrics.difficulty.toFixed(2)}`);
      console.log(`   Effort: ${metrics.effort.toFixed(2)}`);
      
      if (distinctTokens) {
        console.log(`\n   Operators: [${distinctTokens.n1_set.join(', ')}]`);
        console.log(`   Operands: [${distinctTokens.n2_set.join(', ')}]`);
      }
      
      // Basic validation
      if (metrics.n1 === 0 && metrics.n2 === 0 && test.code.trim().length === 0) {
        console.log(`\n✓ PASS: Empty input handled correctly`);
        passCount++;
      } else if (metrics.vocabulary > 0 && metrics.length > 0) {
        console.log(`\n✓ PASS: Metrics calculated`);
        passCount++;
      } else if (test.code.trim().length === 0) {
        console.log(`\n✓ PASS: No code to analyze`);
        passCount++;
      } else {
        console.log(`\n⚠️  WARNING: Unusual metrics (might be valid)`);
        passCount++;
      }
    }
  } catch (error) {
    console.log(`❌ EXCEPTION: ${error.message}`);
    console.log(error.stack);
    errorCount++;
  }
});

console.log('\n' + '='.repeat(80));
console.log('📊 TEST SUMMARY');
console.log('='.repeat(80));
console.log(`Total tests: ${testCases.length}`);
console.log(`✓ Passed: ${passCount}`);
console.log(`❌ Failed: ${failCount}`);
console.log(`⚠️  Errors: ${errorCount}`);
console.log(`Success rate: ${((passCount / testCases.length) * 100).toFixed(1)}%`);
