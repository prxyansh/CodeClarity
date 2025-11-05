'use server';

import { 
  calculateHalsteadMetrics, 
  type HalsteadMetrics, 
  type LineAnalysis, 
  type CalculationMethod, 
  type DistinctTokens,
  type LOCMetrics,
  type CyclomaticMetrics,
  type NestingMetrics,
  type CouplingMetrics
} from '@/lib/halstead';

export interface AnalysisResult {
  metrics: HalsteadMetrics | null;
  lineByLine: LineAnalysis[];
  distinctTokens: DistinctTokens | null;
  loc: LOCMetrics | null;
  cyclomatic: CyclomaticMetrics | null;
  nesting: NestingMetrics | null;
  coupling: CouplingMetrics | null;
  error: string | null;
}

export async function analyzeCode(
  prevState: any,
  formData: FormData
): Promise<AnalysisResult> {
  const code = formData.get('code') as string;
  const method = (formData.get('method') as CalculationMethod) || 'syntactic';

  if (!code || code.trim().length === 0) {
    return { 
      metrics: null, 
      lineByLine: [], 
      distinctTokens: null, 
      loc: null,
      cyclomatic: null,
      nesting: null,
      coupling: null,
      error: 'No code provided. Please paste some C code to analyze.' 
    };
  }

  const result = calculateHalsteadMetrics(code, method);

  if ('error' in result) {
    return { 
      metrics: null, 
      lineByLine: [], 
      distinctTokens: null,
      loc: null,
      cyclomatic: null,
      nesting: null,
      coupling: null,
      error: result.error 
    };
  }

  return { 
    metrics: result.metrics, 
    lineByLine: result.lineByLine, 
    distinctTokens: result.distinctTokens,
    loc: result.loc,
    cyclomatic: result.cyclomatic,
    nesting: result.nesting,
    coupling: result.coupling,
    error: null 
  };
}
