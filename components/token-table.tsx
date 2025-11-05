"use client";

import React from "react";
import type { DistinctTokens } from "@/lib/halstead";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Copy, Download } from "lucide-react";

interface TokenTableProps { distinctTokens: DistinctTokens }

function toCSV(rows: string[]): string {
  return rows.map(v => `"${v.replace(/"/g, '""')}"`).join("\n");
}

const Controls = ({
  tokens,
  onCopy,
  onDownload,
  placeholder
}: {
  tokens: string[];
  onCopy: () => void;
  onDownload: () => void;
  placeholder: string;
}) => (
  <div className="flex items-center justify-between gap-2 mb-2">
    <div className="text-xs text-muted-foreground">{tokens.length.toLocaleString()} items</div>
    <div className="flex gap-2">
      <Button size="icon" variant="ghost" onClick={onCopy} aria-label="Copy list">
        <Copy className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="ghost" onClick={onDownload} aria-label="Download CSV">
        <Download className="h-4 w-4" />
      </Button>
    </div>
  </div>
);

const TokenColumn = ({ title, tokens }: { title: string; tokens: string[] }) => {
  const [query, setQuery] = React.useState("");
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tokens;
    return tokens.filter(t => t.toLowerCase().includes(q));
  }, [query, tokens]);

  const copyAll = async () => {
    try { await navigator.clipboard.writeText(filtered.join("\n")); } catch {}
  };
  const downloadCSV = () => {
    const blob = new Blob([toCSV(filtered)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${title.replace(/\s+/g,'-').toLowerCase()}.csv`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col p-3 rounded-lg border bg-background/50">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">
          {title} <Badge variant="outline" className="ml-2">{tokens.length}</Badge>
        </h4>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <Input value={query} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)} placeholder="Filter…" className="h-8 text-xs" />
        <Controls tokens={filtered} onCopy={copyAll} onDownload={downloadCSV} placeholder="Filter…" />
      </div>
      <ScrollArea className="h-72 w-full rounded-md border">
        <div className="p-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
          {filtered.length ? filtered.map(token => (
            <span key={token} className="inline-flex items-center max-w-full px-2 py-1 rounded-md bg-muted/50 border text-xs font-mono">
              <span className="truncate" title={token}>{token}</span>
            </span>
          )) : (
            <div className="text-xs text-muted-foreground p-2">No matches</div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export function TokenTable({ distinctTokens }: TokenTableProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <h3 className="text-2xl font-headline font-bold text-center mb-6">Distinct Token Sets</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <TokenColumn title="Unique Operators (n1)" tokens={distinctTokens.n1_set} />
        <TokenColumn title="Unique Operands (n2)" tokens={distinctTokens.n2_set} />
        <TokenColumn title="Single-Occ. Operators (n1*)" tokens={distinctTokens.n1_star_set} />
        <TokenColumn title="Single-Occ. Operands (n2*)" tokens={distinctTokens.n2_star_set} />
      </div>
    </div>
  );
}
