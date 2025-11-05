'use client';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { LineAnalysis } from '@/lib/halstead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Copy, Download } from 'lucide-react';

interface CalculationTableProps {
  lineByLine: LineAnalysis[];
}

export function CalculationTable({ lineByLine }: CalculationTableProps) {
  const [query, setQuery] = React.useState('');
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lineByLine;
    return lineByLine.filter(l =>
      (l.lineContent || '').toLowerCase().includes(q) ||
      l.operators.join(' ').toLowerCase().includes(q) ||
      l.operands.join(' ').toLowerCase().includes(q)
    );
  }, [query, lineByLine]);

  const totals = filtered.reduce((acc, line) => {
    acc.operators += line.operatorCount;
    acc.operands += line.operandCount;
    return acc;
  }, { operators: 0, operands: 0 });

  const toCSV = () => {
    const header = ['line','code','operators','operatorCount','operands','operandCount'];
    const rows = filtered.map(l => [
      l.lineNumber,
      (l.lineContent || '').replaceAll('"','""'),
      l.operators.join(' ').replaceAll('"','""'),
      l.operatorCount,
      l.operands.join(' ').replaceAll('"','""'),
      l.operandCount
    ]);
    const csv = [header.join(','), ...rows.map(r => r.map(v => `"${String(v)}"`).join(','))].join('\n');
    return csv;
  }

  const copyCSV = async () => { try { await navigator.clipboard.writeText(toCSV()); } catch {} }
  const downloadCSV = () => {
    const blob = new Blob([toCSV()], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'line-by-line.csv';
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h3 className="text-2xl font-headline font-bold text-center mb-4">Line-by-Line Breakdown</h3>
      <div className="flex items-center justify-between gap-2 mb-3">
        <Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Filter by code, operators, operands…" className="h-9" />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={copyCSV}><Copy className="h-4 w-4 mr-1"/>Copy CSV</Button>
          <Button size="sm" variant="outline" onClick={downloadCSV}><Download className="h-4 w-4 mr-1"/>Download CSV</Button>
        </div>
      </div>
      <div className="rounded-lg border shadow-sm overflow-auto max-h-[60vh]">
        <Table>
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow className="text-xs">
              <TableHead className="w-[72px] text-center">Line</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Operators</TableHead>
              <TableHead className="text-center">Op Count</TableHead>
              <TableHead>Operands</TableHead>
              <TableHead className="text-center">Opnd Count</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((line, idx) => (
              <TableRow key={line.lineNumber} className={idx % 2 ? 'bg-muted/30' : ''}>
                <TableCell className="font-mono text-center text-muted-foreground">{line.lineNumber}</TableCell>
                <TableCell className="font-mono text-xs whitespace-pre-wrap">{line.lineContent || ' '}</TableCell>
                <TableCell className="font-mono text-xs">
                  {line.operators.length ? line.operators.map((op, i) => (
                    <span key={i} className="inline-block mr-1 mb-1 px-1.5 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">{op}</span>
                  )) : <span className="text-muted-foreground">-</span>}
                </TableCell>
                <TableCell className="font-mono text-center font-semibold">{line.operatorCount}</TableCell>
                <TableCell className="font-mono text-xs">
                  {line.operands.length ? line.operands.map((opd, i) => (
                    <span key={i} className="inline-block mr-1 mb-1 px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{opd}</span>
                  )) : <span className="text-muted-foreground">-</span>}
                </TableCell>
                <TableCell className="font-mono text-center font-semibold">{line.operandCount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="bg-muted/50 font-bold">
              <TableCell colSpan={3} className="text-right">Total (N1 & N2)</TableCell>
              <TableCell className="text-center font-mono">{totals.operators}</TableCell>
              <TableCell></TableCell>
              <TableCell className="text-center font-mono">{totals.operands}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  )
}
