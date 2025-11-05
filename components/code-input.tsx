'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeCode } from '@/app/actions/analyze';
import type { AnalysisResult } from '@/app/actions/analyze';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Terminal, FlaskConical, Atom } from 'lucide-react';
import ReportDisplay from './report-display';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';

const initialState: AnalysisResult = {
  metrics: null,
  lineByLine: [],
  distinctTokens: null,
  loc: null,
  cyclomatic: null,
  nesting: null,
  coupling: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-48 h-12 text-lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Analyzing...
        </>
      ) : 'Analyze Code'}
    </Button>
  );
}

export default function CodeInput() {
  const [state, formAction] = useActionState(analyzeCode, initialState);
  const [code, setCode] = useState('');
  const [method, setMethod] = useState('syntactic');
  const resultsRef = useRef<HTMLDivElement>(null);

  const defaultCode = `// Example C code: Bubble Sort
#include <stdio.h>

void swap(int *xp, int *yp) {
    int temp = *xp;
    *xp = *yp;
    *yp = temp;
}

void bubbleSort(int arr[], int n) {
    int i, j;
    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
            }
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    bubbleSort(arr, n);
    printf("Sorted array: \\n");
    int i;
    for (i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}
`;

  useEffect(() => {
    setCode(defaultCode);
  }, []);

  useEffect(() => {
    if (state.metrics || state.error) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [state]);

  return (
    <div className="space-y-8">
      <form action={formAction} className="space-y-6">
        <RadioGroup
          defaultValue="syntactic"
          onValueChange={setMethod}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto"
        >
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0">
                <Label
                  htmlFor="syntactic"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer h-full transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <RadioGroupItem value="syntactic" id="syntactic" className="peer sr-only" />
                  <FlaskConical className="mb-3 h-6 w-6" />
                  <h3 className="font-semibold">Syntactic Model</h3>
                  <p className="text-xs text-center text-muted-foreground mt-1">"Professor's Method" - practical analysis based on token occurrences.</p>
                </Label>
              </CardContent>
            </Card>
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0">
                <Label
                  htmlFor="algorithmic"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer h-full transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <RadioGroupItem value="algorithmic" id="algorithmic" className="peer sr-only" />
                  <Atom className="mb-3 h-6 w-6" />
                  <h3 className="font-semibold">Algorithmic Model</h3>
                  <p className="text-xs text-center text-muted-foreground mt-1">"Halstead's Theoretical" - assumes a minimal set of operators.</p>
                </Label>
              </CardContent>
            </Card>
        </RadioGroup>
        <input type="hidden" name="method" value={method} />
        
        <div className="relative">
          <Textarea
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste your C code here"
            className="font-code text-sm min-h-[400px] bg-card shadow-inner p-4 rounded-lg focus-visible:ring-accent"
            aria-label="C Code Input"
          />
        </div>
        <div className="flex justify-center pt-4">
          <SubmitButton />
        </div>
      </form>
      
      <div ref={resultsRef} className="pt-8">
        {state.error && (
          <Alert variant="destructive" className="max-w-3xl mx-auto">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Analysis Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
        {state.metrics && state.lineByLine && state.distinctTokens && <ReportDisplay metrics={state.metrics} lineByLine={state.lineByLine} distinctTokens={state.distinctTokens} />}
      </div>
    </div>
  );
}
