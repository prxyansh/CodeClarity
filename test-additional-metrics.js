/**
 * Comprehensive Test Suite for Additional Complexity Metrics
 * Tests: LOC, Cyclomatic Complexity, Nesting Depth, Function Coupling
 */

const { calculateHalsteadMetrics } = require('./src/lib/halstead.ts');

// Test 1: Lines of Code (LOC) Metrics
function testLOCMetrics() {
  console.log('\n=== TEST 1: Lines of Code (LOC) Metrics ===\n');
  
  const code = `// This is a comment
#include <stdio.h>

int main() {
    int x = 10; // Inline comment
    /* Multi-line
       comment block */
    printf("Hello");
    
    return 0;
}`;

  const result = calculateHalsteadMetrics(code, 'algorithmic');
  
  if ('error' in result) {
    console.log('❌ ERROR:', result.error);
    return false;
  }
  
  const { loc } = result;
  
  console.log('LOC Metrics:');
  console.log('  Total Lines:', loc.totalLines);
  console.log('  Code Lines:', loc.codeLines);
  console.log('  Comment Lines:', loc.commentLines);
  console.log('  Blank Lines:', loc.blankLines);
  console.log('  Mixed Lines:', loc.mixedLines);
  console.log('  Pure Code Lines:', loc.pureCodeLines);
  console.log('  Comment Density:', loc.commentDensity + '%');
  
  // Validation
  const expectedTotal = 11;
  const hasCommentLines = loc.commentLines > 0;
  const hasCodeLines = loc.codeLines > 0;
  const hasBlankLines = loc.blankLines > 0;
  
  if (loc.totalLines === expectedTotal && hasCommentLines && hasCodeLines && hasBlankLines) {
    console.log('\n✅ LOC metrics test PASSED');
    return true;
  } else {
    console.log('\n❌ LOC metrics test FAILED');
    return false;
  }
}

// Test 2: Cyclomatic Complexity
function testCyclomaticComplexity() {
  console.log('\n=== TEST 2: Cyclomatic Complexity ===\n');
  
  // Code with multiple decision points
  const code = `
int processData(int x, int y) {
    if (x > 0) {
        for (int i = 0; i < 10; i++) {
            if (i % 2 == 0 && i < 5) {
                printf("Even");
            }
        }
    } else if (x < 0) {
        while (y > 0) {
            y--;
        }
    }
    
    switch (x) {
        case 1:
            return 1;
        case 2:
            return 2;
        default:
            return 0;
    }
}`;

  const result = calculateHalsteadMetrics(code, 'algorithmic');
  
  if ('error' in result) {
    console.log('❌ ERROR:', result.error);
    return false;
  }
  
  const { cyclomatic } = result;
  
  console.log('Cyclomatic Complexity:');
  console.log('  Complexity Score:', cyclomatic.complexity);
  console.log('  Decision Points:', cyclomatic.decisionPoints);
  console.log('  Independent Paths:', cyclomatic.independentPaths);
  console.log('  Recommended Test Cases:', cyclomatic.testCases);
  console.log('  Risk Level:', cyclomatic.riskLevel);
  
  // Expected: if (2), for (1), while (1), case (2), && (1), || (0) = 7 decision points
  // Complexity = 7 + 1 = 8
  const expectedMinComplexity = 7; // At least 7 decision points
  
  if (cyclomatic.complexity >= expectedMinComplexity && cyclomatic.decisionPoints > 0) {
    console.log('\n✅ Cyclomatic complexity test PASSED');
    console.log(`   Expected minimum: ${expectedMinComplexity}, Got: ${cyclomatic.complexity}`);
    return true;
  } else {
    console.log('\n❌ Cyclomatic complexity test FAILED');
    console.log(`   Expected minimum: ${expectedMinComplexity}, Got: ${cyclomatic.complexity}`);
    return false;
  }
}

// Test 3: Nesting Depth
function testNestingDepth() {
  console.log('\n=== TEST 3: Nesting Depth Analysis ===\n');
  
  // Code with deep nesting
  const code = `
int deeplyNested(int x) {
    if (x > 0) {
        for (int i = 0; i < x; i++) {
            if (i % 2 == 0) {
                for (int j = 0; j < i; j++) {
                    if (j > 0) {
                        printf("Deep");
                    }
                }
            }
        }
    }
    return x;
}`;

  const result = calculateHalsteadMetrics(code, 'algorithmic');
  
  if ('error' in result) {
    console.log('❌ ERROR:', result.error);
    return false;
  }
  
  const { nesting } = result;
  
  console.log('Nesting Depth:');
  console.log('  Maximum Depth:', nesting.maxDepth);
  console.log('  Average Depth:', nesting.averageDepth);
  console.log('  Deeply Nested Blocks (>4):', nesting.deeplyNestedBlocks);
  console.log('  Complexity:', nesting.complexity);
  console.log('  Depth Distribution:', JSON.stringify(nesting.depthDistribution, null, 2));
  
  // Expected: nested if + for + if + for + if = depth of 5+
  const expectedMinDepth = 4;
  
  if (nesting.maxDepth >= expectedMinDepth) {
    console.log('\n✅ Nesting depth test PASSED');
    console.log(`   Expected minimum: ${expectedMinDepth}, Got: ${nesting.maxDepth}`);
    return true;
  } else {
    console.log('\n❌ Nesting depth test FAILED');
    console.log(`   Expected minimum: ${expectedMinDepth}, Got: ${nesting.maxDepth}`);
    return false;
  }
}

// Test 4: Function Coupling
function testFunctionCoupling() {
  console.log('\n=== TEST 4: Function Coupling Analysis ===\n');
  
  const code = `
int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}

int calculate(int x, int y) {
    int sum = add(x, y);
    int product = multiply(x, y);
    return add(sum, product);
}

int main() {
    int result = calculate(5, 10);
    printf("%d", result);
    return 0;
}`;

  const result = calculateHalsteadMetrics(code, 'algorithmic');
  
  if ('error' in result) {
    console.log('❌ ERROR:', result.error);
    return false;
  }
  
  const { coupling } = result;
  
  console.log('Function Coupling:');
  console.log('  Total Functions:', coupling.totalFunctions);
  console.log('  Total Function Calls:', coupling.functionCalls);
  console.log('  Unique Functions Called:', coupling.uniqueFunctionsCalled);
  console.log('  Average Coupling:', coupling.averageCoupling);
  console.log('  Max Coupling:', coupling.maxCoupling);
  console.log('  Coupling Density:', coupling.couplingDensity);
  console.log('  Coupling Level:', coupling.couplingLevel);
  console.log('  Function Call Graph:');
  Object.entries(coupling.functionCallGraph).forEach(([func, calls]) => {
    console.log(`    ${func}() -> ${calls.length > 0 ? calls.join(', ') : 'no calls'}`);
  });
  
  // Expected: 4 functions (add, multiply, calculate, main)
  // calculate calls add (2x) and multiply (1x)
  // main calls calculate (1x) and printf (1x)
  const expectedMinFunctions = 4;
  const expectedMinCalls = 4;
  
  if (coupling.totalFunctions >= expectedMinFunctions && coupling.functionCalls >= expectedMinCalls) {
    console.log('\n✅ Function coupling test PASSED');
    console.log(`   Functions: ${coupling.totalFunctions}, Calls: ${coupling.functionCalls}`);
    return true;
  } else {
    console.log('\n❌ Function coupling test FAILED');
    console.log(`   Expected min functions: ${expectedMinFunctions}, Got: ${coupling.totalFunctions}`);
    console.log(`   Expected min calls: ${expectedMinCalls}, Got: ${coupling.functionCalls}`);
    return false;
  }
}

// Test 5: Complex Real-World Example
function testComplexExample() {
  console.log('\n=== TEST 5: Complex Real-World Example ===\n');
  
  const code = `
#include <stdio.h>
#include <stdlib.h>

// Bubble sort implementation
int sort(int x[], int n) {
    int i, j, save, im1;
    
    if (n < 2) return 1;
    
    for (i = 2; i <= n; i++) {
        im1 = i - 1;
        for (j = 1; j <= im1; j++) {
            if (x[i] < x[j]) {
                save = x[i];
                x[i] = x[j];
                x[j] = save;
            }
        }
    }
    return 0;
}

int main() {
    int arr[5] = {5, 2, 8, 1, 9};
    int result = sort(arr, 5);
    
    if (result == 0) {
        printf("Sorted successfully\\n");
    } else {
        printf("Sort failed\\n");
    }
    
    return 0;
}`;

  const result = calculateHalsteadMetrics(code, 'algorithmic');
  
  if ('error' in result) {
    console.log('❌ ERROR:', result.error);
    return false;
  }
  
  const { loc, cyclomatic, nesting, coupling } = result;
  
  console.log('Complete Metrics Summary:');
  console.log('\n  LOC:');
  console.log('    Total Lines:', loc.totalLines);
  console.log('    Code Lines:', loc.codeLines);
  console.log('    Comment Density:', loc.commentDensity + '%');
  
  console.log('\n  Cyclomatic Complexity:');
  console.log('    Score:', cyclomatic.complexity);
  console.log('    Risk:', cyclomatic.riskLevel);
  
  console.log('\n  Nesting Depth:');
  console.log('    Max Depth:', nesting.maxDepth);
  console.log('    Complexity:', nesting.complexity);
  
  console.log('\n  Function Coupling:');
  console.log('    Total Functions:', coupling.totalFunctions);
  console.log('    Function Calls:', coupling.functionCalls);
  console.log('    Coupling Level:', coupling.couplingLevel);
  
  // Validation
  const validLOC = loc.totalLines > 20 && loc.codeLines > 0;
  const validCyclomatic = cyclomatic.complexity > 1 && cyclomatic.riskLevel === 'Low';
  const validNesting = nesting.maxDepth >= 2;
  const validCoupling = coupling.totalFunctions >= 2;
  
  if (validLOC && validCyclomatic && validNesting && validCoupling) {
    console.log('\n✅ Complex example test PASSED');
    return true;
  } else {
    console.log('\n❌ Complex example test FAILED');
    console.log('   LOC valid:', validLOC);
    console.log('   Cyclomatic valid:', validCyclomatic);
    console.log('   Nesting valid:', validNesting);
    console.log('   Coupling valid:', validCoupling);
    return false;
  }
}

// Test 6: Edge Cases
function testEdgeCases() {
  console.log('\n=== TEST 6: Edge Cases ===\n');
  
  // Empty code
  console.log('Testing empty code...');
  let result = calculateHalsteadMetrics('', 'algorithmic');
  if (!('error' in result) && result.loc.totalLines === 0) {
    console.log('  ✓ Empty code handled correctly');
  } else {
    console.log('  ✗ Empty code failed');
    return false;
  }
  
  // Only comments
  console.log('Testing code with only comments...');
  result = calculateHalsteadMetrics('// Just a comment\n/* Another comment */', 'algorithmic');
  if (!('error' in result) && result.loc.commentLines > 0 && result.loc.codeLines === 0) {
    console.log('  ✓ Comment-only code handled correctly');
  } else {
    console.log('  ✗ Comment-only code failed');
    return false;
  }
  
  // No functions
  console.log('Testing code without functions...');
  result = calculateHalsteadMetrics('int x = 10;', 'algorithmic');
  if (!('error' in result) && result.coupling.totalFunctions === 0) {
    console.log('  ✓ No-function code handled correctly');
  } else {
    console.log('  ✗ No-function code failed');
    return false;
  }
  
  // Simple code (no nesting, no decisions)
  console.log('Testing simple linear code...');
  result = calculateHalsteadMetrics('int main() { int x = 5; return 0; }', 'algorithmic');
  if (!('error' in result) && result.cyclomatic.complexity === 1 && result.nesting.maxDepth <= 1) {
    console.log('  ✓ Simple linear code handled correctly');
  } else {
    console.log('  ✗ Simple linear code failed');
    return false;
  }
  
  console.log('\n✅ Edge cases test PASSED');
  return true;
}

// Run all tests
function runAllTests() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   Additional Complexity Metrics - Comprehensive Tests     ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  const tests = [
    { name: 'LOC Metrics', fn: testLOCMetrics },
    { name: 'Cyclomatic Complexity', fn: testCyclomaticComplexity },
    { name: 'Nesting Depth', fn: testNestingDepth },
    { name: 'Function Coupling', fn: testFunctionCoupling },
    { name: 'Complex Example', fn: testComplexExample },
    { name: 'Edge Cases', fn: testEdgeCases },
  ];
  
  const results = tests.map(test => ({
    name: test.name,
    passed: test.fn()
  }));
  
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                      TEST SUMMARY                          ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
  
  results.forEach(({ name, passed }) => {
    console.log(`  ${passed ? '✅' : '❌'} ${name}`);
  });
  
  const passedCount = results.filter(r => r.passed).length;
  const totalCount = results.length;
  const passRate = Math.round((passedCount / totalCount) * 100);
  
  console.log('\n' + '─'.repeat(60));
  console.log(`  Total: ${passedCount}/${totalCount} tests passed (${passRate}%)`);
  console.log('─'.repeat(60) + '\n');
  
  if (passedCount === totalCount) {
    console.log('🎉 ALL TESTS PASSED! Additional metrics implementation is working correctly.\n');
  } else {
    console.log(`⚠️  ${totalCount - passedCount} test(s) failed. Please review the implementation.\n`);
  }
}

// Run the test suite
runAllTests();
