// A hybrid implementation of Halstead metric calculation for ANSI C.

export type CalculationMethod = 'syntactic' | 'algorithmic';

export interface LineAnalysis {
  lineNumber: number;
  lineContent: string;
  operators: string[];
  operands: string[];
  operatorCount: number;
  operandCount: number;
}

const C_KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'int',
  'long', 'register', 'return', 'short', 'signed', 'sizeof', 'static',
  'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while'
]);

const C_SYMBOLS = new Set([
  '+', '-', '*', '/', '%', '++', '--',
  '==', '!=', '>', '<', '>=', '<=',
  '&&', '||', '!', '&', '|', '^', '~', '<<', '>>',
  '=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=',
  '?', ':', ',', '->', ';',
  '(', ')', '[', ']', '{', '}'
]);


const PREPROCESSOR_DIRECTIVES = new Set([
  '#include', '#define', '#undef', '#if', '#ifdef', '#ifndef',
  '#else', '#elif', '#endif', '#line', '#error', '#pragma'
]);

// The "inclusive" set of operators for the syntactic/professor's method
const SYNTACTIC_OPERATORS = new Set([...C_KEYWORDS, ...C_SYMBOLS, ...PREPROCESSOR_DIRECTIVES]);

// This regex is designed to capture all meaningful C tokens.
const C_TOKEN_REGEX = /#\w+|\b\w+(?:\.\w+)*\b|->|<<=|>>=|<=|>=|==|!=|&&|\|\||\+\+|--|\+=|-=|\*=|%=|\/=|&=|\^=|\|=|>>|<<|"(?:\\.|[^"])*"|'(?:\\.|[^'])'|\S/g;


export interface HalsteadCounts {
  n1: number; // distinct operators
  n2: number; // distinct operands
  N1: number; // total operators
  N2: number; // total operands
  n1_star: number; // potential distinct operators
  n2_star: number; // potential distinct operands
}

export interface HalsteadMetrics extends HalsteadCounts {
  method: CalculationMethod;
  vocabulary: number;
  length: number;
  calculatedLength: number;
  volume: number;
  difficulty: number;
  effort: number;
  time: number;
  bugs: number;
  programLevel: number;
  potentialVolume: number;
  intelligenceContent: number;
  languageLevel: number;
  trueProgramLevel: number;
}

// Additional complexity metrics interfaces
export interface LOCMetrics {
  totalLines: number;           // Total lines in file
  codeLines: number;            // Lines with actual code
  commentLines: number;         // Lines with comments
  blankLines: number;           // Empty lines
  mixedLines: number;           // Lines with code and comments
  pureCodeLines: number;        // Code lines without comments
  commentDensity: number;       // Percentage of comment lines
}

export interface CyclomaticMetrics {
  complexity: number;           // McCabe's cyclomatic complexity (M)
  decisionPoints: number;       // Number of decision points
  independentPaths: number;     // Number of linearly independent paths
  testCases: number;            // Recommended minimum test cases
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High'; // Risk assessment
  cfg?: ControlFlowGraph;       // Optional control-flow graph artifact
}

// Control Flow Graph types
export interface CFGNode {
  id: string;
  label: string;
  lines?: number[];
}

export interface CFGEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ControlFlowGraph {
  nodes: CFGNode[];
  edges: CFGEdge[];
  counts: { N: number; E: number; P: number; M: number };
  dot: string;
}

export interface NestingMetrics {
  maxDepth: number;             // Maximum nesting depth
  averageDepth: number;         // Average nesting depth across all lines
  depthDistribution: { [depth: number]: number }; // Lines per depth level
  deeplyNestedBlocks: number;   // Blocks with depth > 4 (considered problematic)
  complexity: 'Simple' | 'Moderate' | 'Complex' | 'Very Complex'; // Nesting complexity
}

export interface CouplingMetrics {
  totalFunctions: number;        // Total number of functions
  functionCalls: number;         // Total function call instances
  uniqueFunctionsCalled: number; // Distinct functions called
  averageCoupling: number;       // Average calls per function
  maxCoupling: number;           // Maximum coupling (most called function)
  couplingDensity: number;       // Calls per function ratio
  couplingLevel: 'Loose' | 'Moderate' | 'Tight' | 'Very Tight'; // Coupling assessment
  functionCallGraph: { [fn: string]: string[] }; // Which functions call which
}

export interface CompleteMetrics extends HalsteadMetrics {
  loc: LOCMetrics;
  cyclomatic: CyclomaticMetrics;
  nesting: NestingMetrics;
  coupling: CouplingMetrics;
}

export interface DistinctTokens {
  n1_set: string[];
  n2_set: string[];
  n1_star_set: string[];
  n2_star_set: string[];
}

interface AnalysisOutput {
  lineByLine: LineAnalysis[];
  allOperators: string[];
  allOperands: string[];
}

const STRING_INTERNALS_REGEX = /%[a-zA-Z%]|\\(?:[abfnrtv'"\\]|\?|x[0-9a-fA-F]{1,2}|[0-7]{1,3})/g;

/**
 * Calculate Lines of Code (LOC) metrics
 * Categorizes each line as code, comment, blank, or mixed
 */
function calculateLOC(code: string): LOCMetrics {
  // Treat truly empty input as zero-length file
  if (code.trim() === '') {
    return {
      totalLines: 0,
      codeLines: 0,
      commentLines: 0,
      blankLines: 0,
      mixedLines: 0,
      pureCodeLines: 0,
      commentDensity: 0,
    };
  }
  const lines = code.split('\n');
  let totalLines = lines.length;
  let blankLines = 0;
  let commentLines = 0;
  let codeLines = 0;
  let mixedLines = 0;
  
  let inMultiLineComment = false;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    // Check for blank lines
    if (trimmed === '') {
      blankLines++;
      continue;
    }
    
    // Track multi-line comment state
    let hasCode = false;
    let hasComment = false;
    let tempLine = trimmed;
    
    // Check for multi-line comment start
    if (tempLine.includes('/*')) {
      hasComment = true;
      inMultiLineComment = true;
      // Check if there's code before the comment
      const beforeComment = tempLine.substring(0, tempLine.indexOf('/*')).trim();
      if (beforeComment !== '') hasCode = true;
    }
    
    // Check for multi-line comment end
    if (tempLine.includes('*/')) {
      hasComment = true;
      inMultiLineComment = false;
      // Check if there's code after the comment
      const afterComment = tempLine.substring(tempLine.indexOf('*/') + 2).trim();
      if (afterComment !== '') hasCode = true;
    }
    
    // If we're inside a multi-line comment (and no */ on this line)
    if (inMultiLineComment && !tempLine.includes('*/')) {
      hasComment = true;
    }
    
    // Check for single-line comments
    if (tempLine.includes('//')) {
      hasComment = true;
      // Check if there's code before the comment
      const beforeComment = tempLine.substring(0, tempLine.indexOf('//')).trim();
      if (beforeComment !== '') hasCode = true;
    }
    
    // If no comment markers found, it must be code
    if (!hasComment) {
      hasCode = true;
    }
    
    // Categorize the line
    if (hasCode && hasComment) {
      mixedLines++;
      codeLines++;
    } else if (hasCode) {
      codeLines++;
    } else if (hasComment) {
      commentLines++;
    }
  }
  
  const pureCodeLines = codeLines - mixedLines;
  const commentDensity = totalLines > 0 ? ((commentLines + mixedLines) / totalLines) * 100 : 0;
  
  return {
    totalLines,
    codeLines,
    commentLines,
    blankLines,
    mixedLines,
    pureCodeLines,
    commentDensity: Math.round(commentDensity * 100) / 100,
  };
}

/**
 * Calculate McCabe's Cyclomatic Complexity
 * Formula: M = E - N + 2P
 * Where: E = edges, N = nodes, P = connected components
 * Simplified: M = decision_points + 1
 * 
 * Decision points: if, else if, for, while, do, case, &&, ||, ?
 */
function calculateCyclomaticComplexity(code: string): CyclomaticMetrics {
  // Remove comments and strings to avoid false positives
  const cleanCode = code
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
    .replace(/\/\/.*/g, '') // Remove single-line comments
    .replace(/"(?:\\.|[^"\\])*"/g, '""') // Replace strings with empty strings
    .replace(/'(?:\\.|[^'\\])'/g, "''"); // Replace char literals
  
  let decisionPoints = 0;
  
  // Count control flow keywords
  const controlFlowKeywords = ['if', 'for', 'while', 'case'];
  for (const keyword of controlFlowKeywords) {
    // Use word boundaries to avoid matching within identifiers
    const regex = new RegExp(`\\b${keyword}\\b`, 'g');
    const matches = cleanCode.match(regex);
    decisionPoints += matches ? matches.length : 0;
  }
  
  // Count logical operators (&&, ||)
  const logicalAndMatches = cleanCode.match(/&&/g);
  const logicalOrMatches = cleanCode.match(/\|\|/g);
  decisionPoints += (logicalAndMatches ? logicalAndMatches.length : 0);
  decisionPoints += (logicalOrMatches ? logicalOrMatches.length : 0);
  
  // Count ternary operators (?)
  const ternaryMatches = cleanCode.match(/\?/g);
  decisionPoints += (ternaryMatches ? ternaryMatches.length : 0);
  
  // McCabe's formula: M = decision_points + 1
  const complexity = decisionPoints + 1;
  const independentPaths = complexity; // Number of linearly independent paths
  const testCases = complexity; // Minimum recommended test cases
  
  // Risk assessment based on complexity
  let riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  if (complexity <= 10) {
    riskLevel = 'Low';
  } else if (complexity <= 20) {
    riskLevel = 'Moderate';
  } else if (complexity <= 50) {
    riskLevel = 'High';
  } else {
    riskLevel = 'Very High';
  }
  
  return {
    complexity,
    decisionPoints,
    independentPaths,
    testCases,
    riskLevel,
  };
}

/**
 * Very lightweight, best-effort Control Flow Graph builder for common C constructs.
 * Captures: entry/exit, sequential prelude, ternary (?:) as a diamond with merge,
 * while/if conditions, short-circuit && and || as sequential condition nodes,
 * break (to after loop), increment/return as simple blocks.
 * Note: This is a heuristic builder intended for visualization and aligns with
 * M = E - N + 2P for typical patterns.
 */
function buildCFG(code: string): ControlFlowGraph {
  const strip = (s: string) => s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])'/g, "''");

  const rawLines = code.split('\n');
  const lines = strip(code).split('\n').map((l, i) => ({ n: i + 1, raw: rawLines[i] ?? '', text: l.trim() }));

  const nodes: CFGNode[] = [];
  const edges: CFGEdge[] = [];

  let id = 0;
  const nid = () => `N${id++}`;
  const addNode = (label: string, lineNums?: number[]): string => {
    const nodeId = nid();
    nodes.push({ id: nodeId, label, lines: lineNums && lineNums.length ? lineNums : undefined });
    return nodeId;
  };
  const addEdge = (from: string, to: string, label?: string) => edges.push({ from, to, label });

  const entry = addNode('Entry');
  let cursor = entry;

  // Group initial sequential lines until first control structure or ternary
  const controlRe = /\b(if|for|while|switch)\b|\?/;
  const seqLines: number[] = [];
  for (const ln of lines) {
    if (!ln.text) continue;
    if (controlRe.test(ln.text)) break;
    seqLines.push(ln.n);
  }
  let i = 0;
  if (seqLines.length) {
    const firstCtrl = seqLines[seqLines.length - 1];
    // Find index after the last sequential line
    i = lines.findIndex(l => l.n === firstCtrl) + 1;
    const init = addNode('init (sequential)', seqLines);
    addEdge(cursor, init);
    cursor = init;
  }

  const nextNonEmptyIndex = (start: number) => {
    for (let k = start; k < lines.length; k++) {
      if (lines[k].text) return k;
    }
    return lines.length;
  };

  // Ternary operator on a line (best-effort): X ? A : B;
  if (i < lines.length && /\?/.test(lines[i]?.text || '')) {
    const condMatch = lines[i].text.match(/\((.*)\)\s*\?/);
    const ternCond = condMatch && condMatch[1] ? condMatch[1] : 'cond';
    const tern = addNode(`?: (${ternCond})`, [lines[i].n]);
    addEdge(cursor, tern);
    // Try to extract true/false arms for labeling
    const m = lines[i].text.match(/\?\s*([^:;]+)\s*:\s*([^;]+);?/);
    const thenLbl = m ? m[1].trim() : 'then';
    const elseLbl = m ? m[2].trim() : 'else';
    const tNode = addNode(thenLbl, [lines[i].n]);
    const fNode = addNode(elseLbl, [lines[i].n]);
    addEdge(tern, tNode, 'true');
    addEdge(tern, fNode, 'false');
    const merge = addNode('merge after ternary');
    addEdge(tNode, merge);
    addEdge(fNode, merge);
    cursor = merge;
    i = nextNonEmptyIndex(i + 1);
  }

  // While loop (simple model)
  let afterWhileAnchor = '';
  if (i < lines.length && /^while\s*\(/.test(lines[i].text)) {
    const whileNode = addNode(lines[i].text, [lines[i].n]);
    addEdge(cursor, whileNode);
    // body start index
    const bodyStart = i + 1;
    // Inside: look for if with &&/|| and increment/break/return
    // Cond split on && or ||
    // Find the if line
    let ifIdx = lines.findIndex((l, idx) => idx >= bodyStart && /^(if)\s*\(/.test(l.text));
    const thenBlockIdx = ifIdx >= 0 ? nextNonEmptyIndex(ifIdx + 1) : -1;
    const incIdx = lines.findIndex((l, idx) => idx >= bodyStart && /\+\+|--/.test(l.text));
    const retIdx = lines.findIndex((l, idx) => idx > i && /^return\b/.test(l.text));
    afterWhileAnchor = addNode(retIdx >= 0 ? lines[retIdx].text : 'after while');
    if (retIdx >= 0) {
      addEdge(afterWhileAnchor, addNode('Exit'));
    }

    addEdge(whileNode, afterWhileAnchor, 'false');

    // If found, model short-circuit
    if (ifIdx >= 0) {
      const condText = lines[ifIdx].text;
      const condInside = (condText.match(/\((.*)\)/) || [])[1] || 'cond';
      // Split by && or || preserving order
      const parts = condInside.split(/\|\||&&/).map(s => s.trim()).filter(Boolean);
      const ops = (condInside.match(/\|\||&&/g) || []);
      // First condition node
      const c1 = addNode(`cond1 (${parts[0] || 'cond1'})`, [lines[ifIdx].n]);
      addEdge(whileNode, c1, 'true');
      let lastCond = c1;
      // For additional conjuncts, chain
      for (let p = 1; p < parts.length; p++) {
        const cx = addNode(`cond${p + 1} (${parts[p]})`, [lines[ifIdx].n]);
        addEdge(lastCond, cx, ops[p - 1] === '||' ? '||' : 'true');
        // If OR, false would go to else/increment; we treat both as sequential for visualization
        lastCond = cx;
      }

      // Then-block (look for break)
      const thenNode = addNode('then { ... }', [lines[thenBlockIdx]?.n].filter(Boolean) as number[]);
      addEdge(lastCond, thenNode, 'true');
      addEdge(thenNode, afterWhileAnchor, 'break');

      // Increment path on any false along the chain
      const incNode = incIdx >= 0 ? addNode(lines[incIdx].text, [lines[incIdx].n]) : addNode('increment');
      addEdge(c1, incNode, 'false');
      if (parts.length > 1) {
        // false on subsequent conds also go to increment
        for (let p = 2; p <= parts.length; p++) {
          // we approximate by linking lastCond false to inc as well
          addEdge(lastCond, incNode, 'false');
        }
      }
      addEdge(incNode, whileNode);
      cursor = afterWhileAnchor;
      i = retIdx >= 0 ? retIdx + 1 : lines.length;
    } else {
      // No inner if: make a generic body and loop back
      const body = addNode('body');
      addEdge(whileNode, body, 'true');
      addEdge(body, whileNode);
      cursor = afterWhileAnchor;
      i = retIdx >= 0 ? retIdx + 1 : lines.length;
    }
  }

  // Any trailing return not captured
  for (; i < lines.length; i++) {
    const t = lines[i].text;
    if (!t) continue;
    const n = addNode(t, [lines[i].n]);
    addEdge(cursor, n);
    cursor = n;
  }

  // Exit node if not already
  const exit = addNode('Exit');
  addEdge(cursor, exit);

  const N = nodes.length;
  const E = edges.length;
  const P = 1;
  const M = E - N + 2 * P;

  const dotLines: string[] = [];
  dotLines.push('digraph CFG {');
  dotLines.push('  rankdir=LR;');
  dotLines.push('  node [shape=box, fontsize=11, fontname="Inter"];');
  for (const n of nodes) {
    const shape = /Entry|Exit/.test(n.label) ? 'oval' : 'box';
    dotLines.push(`  ${n.id} [label="${n.id}: ${n.label.replace(/"/g, '\\"')}", shape=${shape}];`);
  }
  for (const e of edges) {
    const lab = e.label ? ` [label="${e.label}"]` : '';
    dotLines.push(`  ${e.from} -> ${e.to}${lab};`);
  }
  dotLines.push('}');

  return {
    nodes,
    edges,
    counts: { N, E, P, M },
    dot: dotLines.join('\n'),
  };
}

/**
 * Calculate Nesting Depth metrics
 * Tracks the depth of nested control structures (braces, parentheses, brackets)
 */
function calculateNestingDepth(code: string): NestingMetrics {
  // Remove comments and strings
  const cleanCode = code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*/g, '')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])'/g, "''");
  
  const lines = cleanCode.split('\n');
  let currentDepth = 0;
  let maxDepth = 0;
  let totalDepth = 0;
  let linesWithCode = 0;
  const depthDistribution: { [depth: number]: number } = {};
  let deeplyNestedBlocks = 0;
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === '') continue;
    
    // Track depth changes
    for (const char of trimmed) {
      if (char === '{' || char === '(' || char === '[') {
        currentDepth++;
        if (currentDepth > maxDepth) {
          maxDepth = currentDepth;
        }
      } else if (char === '}' || char === ')' || char === ']') {
        currentDepth = Math.max(0, currentDepth - 1);
      }
    }
    
    // Record depth for this line
    if (trimmed !== '{' && trimmed !== '}') {
      totalDepth += currentDepth;
      linesWithCode++;
      
      // Track distribution
      depthDistribution[currentDepth] = (depthDistribution[currentDepth] || 0) + 1;
      
      // Count deeply nested blocks (depth > 4)
      if (currentDepth > 4) {
        deeplyNestedBlocks++;
      }
    }
  }
  
  const averageDepth = linesWithCode > 0 ? totalDepth / linesWithCode : 0;
  
  // Complexity assessment
  let complexity: 'Simple' | 'Moderate' | 'Complex' | 'Very Complex';
  if (maxDepth <= 2) {
    complexity = 'Simple';
  } else if (maxDepth <= 4) {
    complexity = 'Moderate';
  } else if (maxDepth <= 6) {
    complexity = 'Complex';
  } else {
    complexity = 'Very Complex';
  }
  
  return {
    maxDepth,
    averageDepth: Math.round(averageDepth * 100) / 100,
    depthDistribution,
    deeplyNestedBlocks,
    complexity,
  };
}

/**
 * Calculate Function Coupling metrics
 * Analyzes function definitions and function calls to measure inter-function dependencies
 */
function calculateFunctionCoupling(code: string): CouplingMetrics {
  // Remove comments and strings
  const cleanCode = code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*/g, '')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])'/g, "''");
  
  // Find all function definitions
  // Pattern: return_type function_name (params) { or just function_name (params) {
  const functionDefRegex = /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\([^)]*\)\s*\{/g;
  const functionDefs = new Set<string>();
  let match;
  
  while ((match = functionDefRegex.exec(cleanCode)) !== null) {
    const funcName = match[1];
    // Exclude C keywords that might match this pattern
    if (!C_KEYWORDS.has(funcName)) {
      functionDefs.add(funcName);
    }
  }
  
  // Find all function calls
  // Pattern: function_name(
  const functionCallRegex = /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g;
  const functionCalls: string[] = [];
  const functionCallGraph: { [fn: string]: string[] } = {};
  
  // Initialize call graph for all defined functions
  for (const func of functionDefs) {
    functionCallGraph[func] = [];
  }
  
  // Track which function we're currently in (simplified scope tracking)
  let currentFunction = 'global';
  const lines = cleanCode.split('\n');
  let braceDepth = 0;
  let functionStack: string[] = [];
  
  for (const line of lines) {
    // Track function entries
    const funcDefMatch = line.match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\([^)]*\)\s*\{/);
    if (funcDefMatch && !C_KEYWORDS.has(funcDefMatch[1])) {
      functionStack.push(funcDefMatch[1]);
      currentFunction = funcDefMatch[1];
    }
    
    // Track brace depth to know when we exit a function
    for (const char of line) {
      if (char === '{') braceDepth++;
      else if (char === '}') {
        braceDepth--;
        if (braceDepth === 0 && functionStack.length > 0) {
          functionStack.pop();
          currentFunction = functionStack.length > 0 ? functionStack[functionStack.length - 1] : 'global';
        }
      }
    }
    
    // Find function calls in this line
    let callMatch;
    const callRegex = /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g;
    while ((callMatch = callRegex.exec(line)) !== null) {
      const calledFunc = callMatch[1];
      // Exclude keywords and the current function being defined
      if (!C_KEYWORDS.has(calledFunc) && calledFunc !== currentFunction) {
        functionCalls.push(calledFunc);
        
        // Track in call graph
        if (currentFunction in functionCallGraph) {
          functionCallGraph[currentFunction].push(calledFunc);
        }
      }
    }
  }
  
  const uniqueFunctionsCalled = new Set(functionCalls).size;
  const totalFunctions = functionDefs.size;
  const functionCallsCount = functionCalls.length;
  
  // Calculate coupling metrics
  const averageCoupling = totalFunctions > 0 ? functionCallsCount / totalFunctions : 0;
  
  // Find max coupling (most called function)
  const callCounts: { [fn: string]: number } = {};
  for (const call of functionCalls) {
    callCounts[call] = (callCounts[call] || 0) + 1;
  }
  const maxCoupling = Math.max(0, ...Object.values(callCounts));
  
  const couplingDensity = totalFunctions > 0 ? uniqueFunctionsCalled / totalFunctions : 0;
  
  // Coupling assessment
  let couplingLevel: 'Loose' | 'Moderate' | 'Tight' | 'Very Tight';
  if (averageCoupling <= 2) {
    couplingLevel = 'Loose';
  } else if (averageCoupling <= 5) {
    couplingLevel = 'Moderate';
  } else if (averageCoupling <= 10) {
    couplingLevel = 'Tight';
  } else {
    couplingLevel = 'Very Tight';
  }
  
  return {
    totalFunctions,
    functionCalls: functionCallsCount,
    uniqueFunctionsCalled,
    averageCoupling: Math.round(averageCoupling * 100) / 100,
    maxCoupling,
    couplingDensity: Math.round(couplingDensity * 100) / 100,
    couplingLevel,
    functionCallGraph,
  };
}

/**
 * Implements the "algorithmic" Halstead counting logic based on the PDF specification.
 * Key rules from PDF Section 4.5:
 * 1. Ignore all preprocessor directives and comments
 * 2. Ignore all pure declarations (no initialization)
 * 3. Ignore function signatures (return type, name, parameters) - only count opening {
 * 4. Declaration with initialization: ignore type specifier, count only executable part (variable = value)
 * 5. Matched pairs (), {}, [] count as ONE operator each (not individual symbols)
 * 6. Function calls: function name is operator + () is a separate operator
 */
function algorithmicHalsteadAnalysis(code: string): AnalysisOutput {
    // Step 1: Remove comments
    const codeWithoutComments = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
    
    // Step 2: Remove preprocessor directives
    const codeWithoutPreprocessor = codeWithoutComments.replace(/^\s*#.*/gm, '');
    
    const lines = codeWithoutPreprocessor.split('\n');
    
    const lineByLine: LineAnalysis[] = [];
    const allOperators: string[] = [];
    const allOperands: string[] = [];
    
    let insideFunctionBody = false;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmedLine = line.trim();
        
        const lineOperators: string[] = [];
        const lineOperands: string[] = [];
        
        // Skip empty lines
        if (!trimmedLine) {
            lineByLine.push({
                lineNumber: i + 1,
                lineContent: line,
                operators: [],
                operands: [],
                operatorCount: 0,
                operandCount: 0,
            });
            continue;
        }
        
        // Rule: Function signature lines are ignored except for opening {
        // Match function declaration pattern: type funcname(...) {
        const funcSigMatch = trimmedLine.match(/^(?:unsigned\s+|const\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+)\s+[a-zA-Z_]\w*\s*\(/);
        
        if (funcSigMatch && !insideFunctionBody) {
            // This is a function signature - ignore everything except opening {
            if (trimmedLine.includes('{')) {
                lineOperators.push('{}');
                insideFunctionBody = true;
            }
            
            lineByLine.push({
                lineNumber: i + 1,
                lineContent: line,
                operators: lineOperators,
                operands: lineOperands,
                operatorCount: lineOperators.length,
                operandCount: lineOperands.length,
            });
            allOperators.push(...lineOperators);
            continue;
        }
        
        // Rule: Pure declarations are completely ignored
        const isPureDeclaration = /^\s*(?:extern\s+|static\s+|const\s+|auto\s+|register\s+)?(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+|union\s+\w+|enum\s+\w+)\s+[a-zA-Z_]\w*(?:\s*,\s*[a-zA-Z_]\w*)*\s*;\s*$/.test(trimmedLine);
        
        if (isPureDeclaration) {
            lineByLine.push({
                lineNumber: i + 1,
                lineContent: line,
                operators: [],
                operands: [],
                operatorCount: 0,
                operandCount: 0,
            });
            continue;
        }
        
        // Parse the line
        const tokens = line.match(C_TOKEN_REGEX) || [];
        
        // Check if this line has declaration with initialization
        const declWithInitMatch = trimmedLine.match(/^\s*(?:extern\s+|static\s+|const\s+|auto\s+|register\s+)?(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+|union\s+\w+|enum\s+\w+)\s+([a-zA-Z_]\w*)\s*=/);
        
        let skipUntilVarName = false;
        let foundVarName = false;
        
        if (declWithInitMatch) {
            skipUntilVarName = true;
        }
        
        for (let j = 0; j < tokens.length; j++) {
            const token = tokens[j];
            const prevToken = j > 0 ? tokens[j - 1] : null;
            const nextToken = j < tokens.length - 1 ? tokens[j + 1] : null;
            
            // Skip type specifiers in declaration with initialization
            if (skipUntilVarName && !foundVarName) {
                if (token === 'int' || token === 'char' || token === 'float' || token === 'double' || token === 'void' || 
                    token === 'long' || token === 'short' || token === 'signed' || token === 'unsigned' ||
                    token === 'static' || token === 'extern' || token === 'const' || token === 'auto' || token === 'register' ||
                    token === 'struct' || token === 'union' || token === 'enum') {
                    continue;
                }
                if (token.match(/^[a-zA-Z_]\w*$/)) {
                    // This is the variable name being declared
                    foundVarName = true;
                    lineOperands.push(token);
                    continue;
                }
            }
            
            // Handle closing braces
            if (token === '}') {
                // Closing braces don't add to count (already counted with opening)
                continue;
            }
            
            // Handle opening braces
            if (token === '{') {
                lineOperators.push('{}');
                continue;
            }
            
            // Handle parentheses - but don't skip what's inside!
            if (token === '(') {
                // Check if this is part of a control structure or function call
                if (prevToken === 'if' || prevToken === 'while' || prevToken === 'for' || prevToken === 'switch' || prevToken === 'sizeof') {
                    lineOperators.push('()');
                    // We'll count () as ONE operator, but still process tokens inside
                    // Mark that we're inside a paren group so we skip the closing )
                    continue;
                }
                // For function calls, the () was already handled when we saw the function name
                continue;
            }
            
            if (token === ')') {
                // Skip closing parens (already counted as pairs)
                continue;
            }
            
            // Handle brackets - count [] as ONE operator but process contents
            if (token === '[') {
                lineOperators.push('[]');
                // Continue processing tokens inside - we'll skip the matching ]
                continue;
            }
            
            if (token === ']') {
                // Skip closing bracket (already counted)
                continue;
            }
            
            // Control flow keywords
            if (['if', 'else', 'switch', 'case', 'default', 'for', 'while', 'do', 'break', 'continue', 'goto', 'return'].includes(token)) {
                lineOperators.push(token);
                continue;
            }
            
            // Storage class and type qualifiers
            if (['auto', 'extern', 'register', 'static', 'typedef', 'const', 'volatile'].includes(token)) {
                lineOperators.push(token);
                continue;
            }
            
            // sizeof operator
            if (token === 'sizeof') {
                lineOperators.push(token);
                continue;
            }
            
            // Arithmetic, logical, bitwise, assignment, relational operators
            if (['+', '-', '*', '/', '%', '++', '--', '==', '!=', '>', '<', '>=', '<=', 
                 '&&', '||', '!', '&', '|', '^', '~', '<<', '>>', 
                 '=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=',
                 '?', ':', ',', '->', ';'].includes(token)) {
                lineOperators.push(token);
                continue;
            }
            
            // String literals
            if (token.startsWith('"') && token.endsWith('"')) {
                lineOperands.push(token);
                continue;
            }
            
            // Numeric literals
            if (token.match(/^(?:\d|\.)/)) {
                lineOperands.push(token);
                continue;
            }
            
            // Character literals
            if (token.startsWith("'")) {
                lineOperands.push(token);
                continue;
            }
            
            // Identifiers
            if (token.match(/^[a-zA-Z_]\w*$/)) {
                // Check if it's a function call (followed by parenthesis)
                if (nextToken === '(') {
                    // Function name is an operator
                    lineOperators.push(token);
                } else {
                    // Variable/operand
                    lineOperands.push(token);
                }
                continue;
            }
        }
        
        lineByLine.push({
            lineNumber: i + 1,
            lineContent: line,
            operators: lineOperators,
            operands: lineOperands,
            operatorCount: lineOperators.length,
            operandCount: lineOperands.length,
        });
        
        allOperators.push(...lineOperators);
        allOperands.push(...lineOperands);
    }
    
    return { lineByLine, allOperators, allOperands };
}

/**
 * Implements the "inclusive" Halstead counting logic based on the "Professor's method".
 * It classifies every visible syntactic element.
 */
function inclusiveHalsteadAnalysis(code: string): AnalysisOutput {
    const codeWithoutComments = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');

    const functionDefs = new Set<string>();
    const defPattern = /\b(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+)\s+([a-zA-Z_]\w*)\s*\([^;{)]*\)\s*\{/g;
    let funcMatch;
    while ((funcMatch = defPattern.exec(codeWithoutComments)) !== null) {
      functionDefs.add(funcMatch[1]);
    }

    const lines = codeWithoutComments.split('\n');
    
    const lineByLine: LineAnalysis[] = [];
    const allOperators: string[] = [];
    const allOperands: string[] = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        const lineOperators: string[] = [];
        const lineOperands: string[] = [];
        
        // Special handling for #include lines
        const includeMatch = line.trim().match(/^#include\s+([<"])(.*)([>"])/);
        if (includeMatch) {
            lineOperators.push('#include', includeMatch[1], includeMatch[3]);
            lineOperands.push(includeMatch[2]);
            
            lineByLine.push({
                lineNumber: i + 1,
                lineContent: line,
                operators: lineOperators,
                operands: lineOperands,
                operatorCount: lineOperators.length,
                operandCount: lineOperands.length,
            });
            allOperators.push(...lineOperators);
            allOperands.push(...lineOperands);
            continue;
        }

        const tokens = line.match(C_TOKEN_REGEX) || [];
        const isDeclarationLine = /^\s*(?:extern\s+|static\s+)?(?:const\s+)?\b(?:unsigned\s+)?(?:int|void|float|double|char|long|short|struct\s+\w+)\b/.test(line.trim());

        for (let j = 0; j < tokens.length; j++) {
            const token = tokens[j];
            
            if (SYNTACTIC_OPERATORS.has(token)) {
                lineOperators.push(token);
                continue;
            }

            // Handle string literals and their internal operators
            if (token.startsWith('"') && token.endsWith('"')) {
                lineOperators.push('"'); // Opening quote
                let stringContent = token.substring(1, token.length - 1);
                
                const internalOperators = stringContent.match(STRING_INTERNALS_REGEX);
                if (internalOperators) {
                    lineOperators.push(...internalOperators);
                    // Remove the found operators from the content to not double-count
                    for (const op of internalOperators) {
                      stringContent = stringContent.replace(op, '');
                    }
                }

                // The remaining content itself, if not empty and not just whitespace, is one operand
                if (stringContent.trim()) {
                   lineOperands.push(stringContent);
                }
                
                lineOperators.push('"'); // Closing quote
                continue;
            }

            if (token.match(/^(?:\d|\.)/)) { // numeric literals
                lineOperands.push(token);
                continue;
            }

            if (token.startsWith("'")) { // char literals
                lineOperands.push(token);
                continue;
            }

            if (token.match(/^[a-zA-Z_]\w*$/)) { // identifiers
                const nextToken = tokens[j + 1];

                // Special case for 'main' function as per user rule
                if (token === "main" && nextToken === "(") {
                    lineOperators.push(token);
                    continue;
                }

                // Case: Function pointer call like `(*funcPtr)()`
                if (
                    !isDeclarationLine &&
                    j > 1 &&
                    tokens[j - 2] === '(' &&
                    tokens[j - 1] === '*' &&
                    nextToken === ')' &&
                    tokens[j + 2] === '('
                ) {
                   lineOperators.push(token); // funcPtr is an operator
                   continue;
                }

                // Case: Standard function call or function definition
                if (nextToken === '(') {
                    // It's a function definition if the name is in our pre-scanned set. Definitions are operands.
                    if (functionDefs.has(token)) {
                        lineOperands.push(token);
                    } else {
                        // Otherwise, it's a function call, which is an operator.
                        lineOperators.push(token);
                    }
                } 
                // Case: All other identifiers are operands
                else {
                    lineOperands.push(token);
                }
                continue;
            }
        }
        
        lineByLine.push({
            lineNumber: i + 1,
            lineContent: line,
            operators: lineOperators,
            operands: lineOperands,
            operatorCount: lineOperators.length,
            operandCount: lineOperands.length,
        });
        
        allOperators.push(...lineOperators);
        allOperands.push(...lineOperands);
    }
    
    return { lineByLine, allOperators, allOperands };
}


function getPotentialVocab(allOperators: string[], allOperands: string[], code: string, method: CalculationMethod): Pick<HalsteadCounts, 'n1_star' | 'n2_star'> & Pick<DistinctTokens, 'n1_star_set' | 'n2_star_set'> {
    if (method === 'syntactic') {
        const countOccurrences = (arr: string[]) => arr.reduce((acc, curr) => {
            acc[curr] = (acc[curr] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const operatorOccurrences = countOccurrences(allOperators);
        const operandOccurrences = countOccurrences(allOperands);
        
        const n1_star_set: string[] = [];
        const n1_star_map = new Map<string, boolean>();
        allOperators.forEach(op => {
            if (operatorOccurrences[op] === 1 && !n1_star_map.has(op)) {
                n1_star_set.push(op);
                n1_star_map.set(op, true);
            }
        });

        const n2_star_set: string[] = [];
        const n2_star_map = new Map<string, boolean>();
        allOperands.forEach(opnd => {
            if (operandOccurrences[opnd] === 1 && !n2_star_map.has(opnd)) {
                n2_star_set.push(opnd);
                n2_star_map.set(opnd, true);
            }
        });

        return { 
            n1_star: n1_star_set.length, 
            n2_star: n2_star_set.length,
            n1_star_set,
            n2_star_set
        };

    } else { // 'algorithmic'
        const codeWithoutComments = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
        const functionParams = new Set<string>();
        // Match function definitions to find I/O parameters
        const functionDefs = codeWithoutComments.matchAll(/\w+\s+[a-zA-Z_]\w*\s*\(([^)]*)\)/g);
        
        for(const match of functionDefs) {
             // Exclude function definitions where a body does not immediately follow
            const followingText = codeWithoutComments.substring(match.index + match[0].length).trim();
            if (!followingText.startsWith('{')) continue;

            if (match[1] && match[1].trim() !== 'void' && match[1].trim() !== '') {
              const params = match[1].split(',').map(p => p.trim().split(' ').pop()).filter(Boolean);
              params.forEach(p => p && functionParams.add(p.replace(/[*\[\]]/g, '')));
            }
        }
        
        return {
            n1_star: 2, // Minimal operators: one for function call, one for assignment/return
            n2_star: functionParams.size, // Unique I/O parameters
            n1_star_set: ['call', 'return'], // Theoretical
            n2_star_set: Array.from(functionParams), // Theoretical
        };
    }
}


export function calculateHalsteadMetrics(
  code: string, 
  method: CalculationMethod
): { 
  metrics: HalsteadMetrics, 
  lineByLine: LineAnalysis[], 
  distinctTokens: DistinctTokens,
  loc: LOCMetrics,
  cyclomatic: CyclomaticMetrics,
  nesting: NestingMetrics,
  coupling: CouplingMetrics
} | { error: string } {
    try {
        let analysis: AnalysisOutput;

        if (method === 'syntactic') {
            analysis = inclusiveHalsteadAnalysis(code);
        } else {
            analysis = algorithmicHalsteadAnalysis(code);
        }
        
        const { lineByLine, allOperators, allOperands } = analysis;

        const n1_set = Array.from(new Set(allOperators));
        const n2_set = Array.from(new Set(allOperands));
        const n1 = n1_set.length;
        const n2 = n2_set.length;
        const N1 = allOperators.length;
        const N2 = allOperands.length;
        
        const { n1_star, n2_star, n1_star_set, n2_star_set } = getPotentialVocab(allOperators, allOperands, code, method);

        const distinctTokens: DistinctTokens = {
            n1_set,
            n2_set,
            n1_star_set,
            n2_star_set,
        };
        
        const counts: HalsteadCounts = { n1, n2, N1, N2, n1_star, n2_star };

        const vocabulary = n1 + n2;
        const length = N1 + N2;

        // Calculate additional complexity metrics (always, even for zero-length code)
        const loc = calculateLOC(code);
  const cyclomatic = calculateCyclomaticComplexity(code);
  // Attach CFG for visualization
  const cfg = buildCFG(code);
  cyclomatic.cfg = cfg;
        const nesting = calculateNestingDepth(code);
        const coupling = calculateFunctionCoupling(code);
        
        if (length === 0) {
            const zeroMetrics = {
                ...counts, method, vocabulary: 0, length: 0, calculatedLength: 0, volume: 0, 
                difficulty: 0, effort: 0, time: 0, bugs: 0, programLevel: 0, potentialVolume: 0,
                intelligenceContent: 0, languageLevel: 0, trueProgramLevel: 0
            };
            return { metrics: zeroMetrics, lineByLine, distinctTokens, loc, cyclomatic, nesting, coupling };
        }
        
        
        const log2 = (n: number) => n > 0 ? Math.log(n) / Math.log(2) : 0;
        
        const calculatedLength = n1 * log2(n1) + n2 * log2(n2);
        const volume = length * log2(vocabulary);
        const difficulty = (n2 > 0) ? (n1 / 2) * (N2 / n2) : 0;
        const programLevel = difficulty > 0 ? 1 / difficulty : 0; // L'
        const effort = difficulty * volume;
        
        const potentialVocabulary = n1_star + n2_star;
        const potentialVolume = potentialVocabulary > 0 ? potentialVocabulary * log2(potentialVocabulary) : 0;
        
        const intelligenceContent = programLevel * volume;
        const bugs = effort**(2/3) / 3000;
        const time = effort / 18;
        
        const languageLevel = programLevel * programLevel * volume;
        const trueProgramLevel = volume > 0 ? potentialVolume / volume : 0;

        const metrics: HalsteadMetrics = {
            ...counts,
            method,
            vocabulary,
            length,
            calculatedLength,
            volume,
            difficulty,
            effort,
            time,
            bugs,
            programLevel,
            potentialVolume,
            intelligenceContent,
            languageLevel,
            trueProgramLevel
        };

        return { metrics, lineByLine, distinctTokens, loc, cyclomatic, nesting, coupling };

    } catch(e) {
        return { error: e instanceof Error ? e.message : "An unknown error occurred during analysis." };
    }
}
