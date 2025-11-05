// Comprehensive formula verification test
const { calculateHalsteadMetrics } = require('./src/lib/halstead.ts');
const fs = require('fs');

console.log('='.repeat(80));
console.log('HALSTEAD FORMULA VERIFICATION TEST');
console.log('='.repeat(80));

// Read the test file
const testCode = fs.readFileSync('./ct2test.c', 'utf-8');
console.log('\n📄 Test File: ct2test.c\n');
console.log(testCode);

// Test both methods
['syntactic', 'algorithmic'].forEach(method => {
  console.log('\n' + '='.repeat(80));
  console.log(`TESTING: ${method.toUpperCase()} MODEL`);
  console.log('='.repeat(80));

  const result = calculateHalsteadMetrics(testCode, method);

  if ('error' in result) {
    console.error('❌ Error:', result.error);
    return;
  }

  const { metrics, lineByLine } = result;

  // Manual formula verification
  console.log('\n--- BASE COUNTS (From Token Analysis) ---');
  console.log(`n1 (unique operators):  ${metrics.n1}`);
  console.log(`n2 (unique operands):   ${metrics.n2}`);
  console.log(`N1 (total operators):   ${metrics.N1}`);
  console.log(`N2 (total operands):    ${metrics.N2}`);
  console.log(`n1* (potential ops):    ${metrics.n1_star}`);
  console.log(`n2* (potential opnds):  ${metrics.n2_star}`);

  console.log('\n--- FORMULA VERIFICATION ---');

  // 1. Vocabulary (η)
  const vocabularyCalc = metrics.n1 + metrics.n2;
  const vocabularyMatch = vocabularyCalc === metrics.vocabulary;
  console.log(`\n✓ Vocabulary (η) = n1 + n2`);
  console.log(`  Calculated: ${metrics.n1} + ${metrics.n2} = ${vocabularyCalc}`);
  console.log(`  From System: ${metrics.vocabulary}`);
  console.log(`  ${vocabularyMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 2. Length (N)
  const lengthCalc = metrics.N1 + metrics.N2;
  const lengthMatch = lengthCalc === metrics.length;
  console.log(`\n✓ Length (N) = N1 + N2`);
  console.log(`  Calculated: ${metrics.N1} + ${metrics.N2} = ${lengthCalc}`);
  console.log(`  From System: ${metrics.length}`);
  console.log(`  ${lengthMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 3. Calculated Length (N̂)
  const log2 = n => n > 0 ? Math.log(n) / Math.log(2) : 0;
  const calcLengthCalc = metrics.n1 * log2(metrics.n1) + metrics.n2 * log2(metrics.n2);
  const calcLengthMatch = Math.abs(calcLengthCalc - metrics.calculatedLength) < 0.01;
  console.log(`\n✓ Calculated Length (N̂) = n1*log₂(n1) + n2*log₂(n2)`);
  console.log(`  Calculated: ${metrics.n1}*${log2(metrics.n1).toFixed(4)} + ${metrics.n2}*${log2(metrics.n2).toFixed(4)} = ${calcLengthCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.calculatedLength.toFixed(2)}`);
  console.log(`  ${calcLengthMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 4. Volume (V)
  const volumeCalc = metrics.length * log2(metrics.vocabulary);
  const volumeMatch = Math.abs(volumeCalc - metrics.volume) < 0.01;
  console.log(`\n✓ Volume (V) = N * log₂(η)`);
  console.log(`  Calculated: ${metrics.length} * ${log2(metrics.vocabulary).toFixed(4)} = ${volumeCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.volume.toFixed(2)}`);
  console.log(`  ${volumeMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 5. Difficulty (D)
  const difficultyCalc = (metrics.n1 / 2) * (metrics.N2 / metrics.n2);
  const difficultyMatch = Math.abs(difficultyCalc - metrics.difficulty) < 0.01;
  console.log(`\n✓ Difficulty (D) = (n1/2) * (N2/n2)`);
  console.log(`  Calculated: (${metrics.n1}/2) * (${metrics.N2}/${metrics.n2}) = ${difficultyCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.difficulty.toFixed(2)}`);
  console.log(`  ${difficultyMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 6. Effort (E)
  const effortCalc = metrics.difficulty * metrics.volume;
  const effortMatch = Math.abs(effortCalc - metrics.effort) < 0.01;
  console.log(`\n✓ Effort (E) = D * V`);
  console.log(`  Calculated: ${metrics.difficulty.toFixed(2)} * ${metrics.volume.toFixed(2)} = ${effortCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.effort.toFixed(2)}`);
  console.log(`  ${effortMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 7. Time (T)
  const timeCalc = metrics.effort / 18;
  const timeMatch = Math.abs(timeCalc - metrics.time) < 0.01;
  console.log(`\n✓ Time (T) = E / 18`);
  console.log(`  Calculated: ${metrics.effort.toFixed(2)} / 18 = ${timeCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.time.toFixed(2)}`);
  console.log(`  ${timeMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 8. Bugs (B)
  const bugsCalc = Math.pow(metrics.effort, 2/3) / 3000;
  const bugsMatch = Math.abs(bugsCalc - metrics.bugs) < 0.0001;
  console.log(`\n✓ Bugs (B) = E^(2/3) / 3000`);
  console.log(`  Calculated: ${metrics.effort.toFixed(2)}^(2/3) / 3000 = ${bugsCalc.toFixed(4)}`);
  console.log(`  From System: ${metrics.bugs.toFixed(4)}`);
  console.log(`  ${bugsMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 9. Potential Volume (V*)
  const potentialVocabCalc = metrics.n1_star + metrics.n2_star;
  const potentialVolumeCalc = potentialVocabCalc * log2(potentialVocabCalc);
  const potentialVolumeMatch = Math.abs(potentialVolumeCalc - metrics.potentialVolume) < 0.01;
  console.log(`\n✓ Potential Volume (V*) = (n1* + n2*) * log₂(n1* + n2*)`);
  console.log(`  Calculated: (${metrics.n1_star} + ${metrics.n2_star}) * log₂(${potentialVocabCalc}) = ${potentialVolumeCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.potentialVolume.toFixed(2)}`);
  console.log(`  ${potentialVolumeMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 10. Program Level (L')
  const programLevelCalc = 1 / metrics.difficulty;
  const programLevelMatch = Math.abs(programLevelCalc - metrics.programLevel) < 0.0001;
  console.log(`\n✓ Program Level (L') = 1 / D`);
  console.log(`  Calculated: 1 / ${metrics.difficulty.toFixed(2)} = ${programLevelCalc.toFixed(6)}`);
  console.log(`  From System: ${metrics.programLevel.toFixed(6)}`);
  console.log(`  ${programLevelMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 11. Intelligence Content (I)
  const intelligenceCalc = metrics.programLevel * metrics.volume;
  const intelligenceMatch = Math.abs(intelligenceCalc - metrics.intelligenceContent) < 0.01;
  console.log(`\n✓ Intelligence Content (I) = L' * V`);
  console.log(`  Calculated: ${metrics.programLevel.toFixed(6)} * ${metrics.volume.toFixed(2)} = ${intelligenceCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.intelligenceContent.toFixed(2)}`);
  console.log(`  ${intelligenceMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 12. Language Level (λ)
  const languageLevelCalc = Math.pow(metrics.programLevel, 2) * metrics.volume;
  const languageLevelMatch = Math.abs(languageLevelCalc - metrics.languageLevel) < 0.01;
  console.log(`\n✓ Language Level (λ) = (L')² * V`);
  console.log(`  Calculated: ${metrics.programLevel.toFixed(6)}² * ${metrics.volume.toFixed(2)} = ${languageLevelCalc.toFixed(2)}`);
  console.log(`  From System: ${metrics.languageLevel.toFixed(2)}`);
  console.log(`  ${languageLevelMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // 13. True Program Level (L)
  const trueProgramLevelCalc = metrics.potentialVolume / metrics.volume;
  const trueProgramLevelMatch = Math.abs(trueProgramLevelCalc - metrics.trueProgramLevel) < 0.0001;
  console.log(`\n✓ True Program Level (L) = V* / V`);
  console.log(`  Calculated: ${metrics.potentialVolume.toFixed(2)} / ${metrics.volume.toFixed(2)} = ${trueProgramLevelCalc.toFixed(6)}`);
  console.log(`  From System: ${metrics.trueProgramLevel.toFixed(6)}`);
  console.log(`  ${trueProgramLevelMatch ? '✅ MATCH' : '❌ MISMATCH'}`);

  // Summary
  const allMatch = vocabularyMatch && lengthMatch && calcLengthMatch && volumeMatch && 
                   difficultyMatch && effortMatch && timeMatch && bugsMatch && 
                   potentialVolumeMatch && programLevelMatch && intelligenceMatch && 
                   languageLevelMatch && trueProgramLevelMatch;

  console.log('\n' + '-'.repeat(80));
  console.log(`SUMMARY: ${allMatch ? '✅ ALL FORMULAS CORRECT' : '❌ SOME FORMULAS INCORRECT'}`);
  console.log('-'.repeat(80));
});

console.log('\n' + '='.repeat(80));
console.log('VERIFICATION COMPLETE');
console.log('='.repeat(80));
