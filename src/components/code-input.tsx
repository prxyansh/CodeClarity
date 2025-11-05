'use client';

import { useEffect, useRef, useState } from 'react';
import { analyzeCodeClient, type AnalysisResult } from '@/lib/analyze-client';
import type { CalculationMethod } from '@/lib/halstead';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Terminal, FlaskConical, Atom } from 'lucide-react';
import ReportDisplay from './report-display';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';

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

export default function CodeInput() {
  const [state, setState] = useState<AnalysisResult>(initialState);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [code, setCode] = useState('');
  const [method, setMethod] = useState<CalculationMethod>('syntactic');
  const [filename, setFilename] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      const result = analyzeCodeClient(code, method);
      setState(result);
      setIsAnalyzing(false);
    }, 100);
  };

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

  // Handler for file drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (!file.name.match(/\.(c|h|txt)$/i)) {
        toast({ title: 'Unsupported file type', description: 'Please upload a .c, .h, or .txt file.' });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setCode(text);
        setFilename(file.name);
      };
      reader.onerror = () => {
        toast({ title: 'Error reading file', description: 'Could not read the file.' });
      };
      reader.readAsText(file);
    }
  };

  // Handler for drag events
  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    if (e.type === 'dragleave') setDragActive(false);
  };

  // Handler for manual file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (!file.name.match(/\.(c|h|txt)$/i)) {
        toast({ title: 'Unsupported file type', description: 'Please upload a .c, .h, or .txt file.' });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setCode(text);
        setFilename(file.name);
      };
      reader.onerror = () => {
        toast({ title: 'Error reading file', description: 'Could not read the file.' });
      };
      reader.readAsText(file);
    }
  };

  // Handler to clear file
  const handleClearFile = () => {
    setFilename(null);
    setCode('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleAnalyze} className="space-y-6">
        <RadioGroup
          defaultValue="syntactic"
          onValueChange={(value) => setMethod(value as CalculationMethod)}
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
        
        {/* Drag-and-drop area */}
        <div
          className={`relative border-2 border-dashed rounded-lg transition-colors ${dragActive ? 'border-primary bg-accent/20' : 'border-muted bg-card'}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          tabIndex={0}
          aria-label="Drop C file here or click to upload"
          style={{ minHeight: 120, cursor: 'pointer' }}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            accept=".c,.h,.txt"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <div className="flex flex-col items-center justify-center h-full py-6">
            {filename ? (
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-primary">{filename}</span>
                <Button variant="ghost" size="sm" onClick={handleClearFile}>Clear</Button>
              </div>
            ) : (
              <>
                <svg className="w-8 h-8 text-muted-foreground mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 16v-8m0 0l-4 4m4-4l4 4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                <span className="text-muted-foreground text-sm">Drag & drop a C file here, or click to select</span>
              </>
            )}
          </div>
        </div>
        {/* Existing textarea for manual code input */}
        <div className="relative">
          <Textarea
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste your C code here or drop a file above"
            className="font-code text-sm min-h-[400px] bg-card shadow-inner p-4 rounded-lg focus-visible:ring-accent"
            aria-label="C Code Input"
          />
        </div>
        <div className="flex justify-center pt-4">
          <Button type="submit" disabled={isAnalyzing} className="w-full sm:w-48 h-12 text-lg">
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : 'Analyze Code'}
          </Button>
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
        {state.metrics && state.lineByLine && state.distinctTokens && state.loc && state.cyclomatic && state.nesting && state.coupling && (
          <ReportDisplay 
            metrics={state.metrics} 
            lineByLine={state.lineByLine} 
            distinctTokens={state.distinctTokens}
            loc={state.loc}
            cyclomatic={state.cyclomatic}
            nesting={state.nesting}
            coupling={state.coupling}
          />
        )}
      </div>
    </div>
  );
}
