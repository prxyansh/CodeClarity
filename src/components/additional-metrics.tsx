'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  GitBranch, 
  Layers, 
  Link2, 
  FileText, 
  Code, 
  MessageSquare, 
  FileCode,
  AlertCircle,
  TrendingUp,
  Network,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Info,
  CheckCircle2,
  XCircle,
  Lightbulb
} from 'lucide-react';
import { 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  Legend,
  LabelList
} from 'recharts';
import type { LOCMetrics, CyclomaticMetrics, NestingMetrics, CouplingMetrics } from '@/lib/halstead';

interface AdditionalMetricsProps {
  loc: LOCMetrics;
  cyclomatic: CyclomaticMetrics;
  nesting: NestingMetrics;
  coupling: CouplingMetrics;
}

export function AdditionalMetrics({ loc, cyclomatic, nesting, coupling }: AdditionalMetricsProps) {
  // State for expandable sections
  const [expandedLOC, setExpandedLOC] = React.useState(false);
  const [expandedCyclomatic, setExpandedCyclomatic] = React.useState(false);
  const [expandedNesting, setExpandedNesting] = React.useState(false);
  const [expandedCoupling, setExpandedCoupling] = React.useState(false);

  // Risk color mapping
  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'Low': return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      case 'Moderate': return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30';
      case 'High': return 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30';
      case 'Very High': return 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-500/30';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch(complexity) {
      case 'Simple': return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      case 'Moderate': return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'Complex': return 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30';
      case 'Very Complex': return 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-500/30';
    }
  };

  const getCouplingColor = (level: string) => {
    switch(level) {
      case 'Loose': return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      case 'Moderate': return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'Tight': return 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30';
      case 'Very Tight': return 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-500/30';
    }
  };

  // Chart data preparation
  const locChartData = [
    { name: 'Code', value: loc.pureCodeLines, fill: 'hsl(var(--chart-1))' },
    { name: 'Comments', value: loc.commentLines, fill: 'hsl(var(--chart-2))' },
    { name: 'Mixed', value: loc.mixedLines, fill: 'hsl(var(--chart-3))' },
    { name: 'Blank', value: loc.blankLines, fill: 'hsl(var(--chart-4))' }
  ].filter(item => item.value > 0);

  const complexityGaugeData = [
    { 
      name: 'Complexity', 
      value: cyclomatic.complexity, 
      fill: cyclomatic.riskLevel === 'Low' ? '#22c55e' 
          : cyclomatic.riskLevel === 'Moderate' ? '#eab308'
          : cyclomatic.riskLevel === 'High' ? '#f97316'
          : '#ef4444'
    }
  ];

  const nestingBarData = Object.entries(nesting.depthDistribution)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([depth, count]) => ({
      depth: `Level ${depth}`,
      count,
      fill: Number(depth) <= 2 ? 'hsl(var(--chart-2))' 
          : Number(depth) <= 4 ? 'hsl(var(--chart-3))' 
          : 'hsl(var(--chart-5))'
    }));

  const couplingData = [
    { metric: 'Avg', value: coupling.averageCoupling, fill: 'hsl(var(--chart-1))' },
    { metric: 'Max', value: coupling.maxCoupling, fill: 'hsl(var(--chart-5))' }
  ];

  const chartConfig = {
    value: { label: 'Value' },
    count: { label: 'Lines' }
  };

  // Helpers for CFG artifact actions
  const handleCopyDOT = async () => {
    const dot = cyclomatic?.cfg?.dot;
    if (!dot) return;
    try {
      await navigator.clipboard.writeText(dot);
    } catch {}
  };

  const downloadText = (filename: string, text: string) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadDOT = () => {
    if (cyclomatic?.cfg?.dot) {
      downloadText('control-flow.dot', cyclomatic.cfg.dot);
    }
  };

  const handleDownloadJSON = () => {
    if (cyclomatic?.cfg) {
      downloadText('control-flow.json', JSON.stringify({
        nodes: cyclomatic.cfg.nodes,
        edges: cyclomatic.cfg.edges,
        counts: cyclomatic.cfg.counts,
      }, null, 2));
    }
  };

  return (
    <div className="space-y-10 md:space-y-12">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Additional Complexity Metrics
        </h2>
      </div>

      {/* Lines of Code (LOC) */}
  <Card className="relative rounded-xl border-2 border-border/70 border-l-4 border-l-blue-400/50 bg-card/80 shadow-xl hover:shadow-2xl transition-all duration-400">
  <CardHeader className="py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-snug">
                Lines of Code (LOC)
              </CardTitle>
            </div>
            <Badge variant="outline" className="text-xs">
              Maintainability
            </Badge>
          </div>
          <CardDescription>
            Code distribution and comment density analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileCode className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Total Lines</p>
              </div>
              <p className="text-2xl font-bold">{loc.totalLines}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4 text-blue-500" />
                <p className="text-sm text-muted-foreground">Code Lines</p>
              </div>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{loc.codeLines}</p>
              <p className="text-xs text-muted-foreground">
                ({Math.round((loc.codeLines / loc.totalLines) * 100)}%)
              </p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-green-500" />
                <p className="text-sm text-muted-foreground">Comment Lines</p>
              </div>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{loc.commentLines}</p>
              <p className="text-xs text-muted-foreground">
                ({loc.commentDensity}% density)
              </p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <p className="text-sm text-muted-foreground">Blank Lines</p>
              </div>
              <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">{loc.blankLines}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-purple-500" />
                <p className="text-sm text-muted-foreground">Mixed Lines</p>
              </div>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{loc.mixedLines}</p>
              <p className="text-xs text-muted-foreground">Code + Comment</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4 text-primary" />
                <p className="text-sm text-muted-foreground">Pure Code</p>
              </div>
              <p className="text-2xl font-bold text-primary">{loc.pureCodeLines}</p>
              <p className="text-xs text-muted-foreground">Code only</p>
            </div>
          </div>

          {/* LOC Pie Chart */}
          <div className="mt-6 mb-6">
            <h4 className="text-sm font-semibold mb-3">Line Distribution</h4>
            <ChartContainer config={chartConfig} className="h-[260px] w-full">
              <RechartsPieChart margin={{ top: 0, right: 0, bottom: 32, left: 0 }}>
                <Tooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={locChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {locChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                  <LabelList
                    dataKey="value"
                    position="outside"
                    className="fill-foreground text-xs font-semibold"
                    formatter={(value: number) => `${value}`}
                  />
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry: any) => (
                    <span className="text-xs text-muted-foreground">
                      {value}: {entry.payload.value}
                    </span>
                  )}
                />
              </RechartsPieChart>
            </ChartContainer>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Code Distribution</span>
              <span className="text-muted-foreground">
                {loc.codeLines} / {loc.totalLines}
              </span>
            </div>
            <Progress value={(loc.codeLines / loc.totalLines) * 100} className="h-2" />
          </div>

          {/* Expand/Collapse Button */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpandedLOC(!expandedLOC)}
              className="w-full justify-between hover:bg-primary/5"
            >
              <span className="text-sm font-medium">
                {expandedLOC ? 'Hide' : 'Show'} Detailed Analysis
              </span>
              {expandedLOC ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {/* Detailed Breakdown */}
          {expandedLOC && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
              <div className="p-4 rounded-lg bg-muted/30 border border-border/30 space-y-3">
                <h5 className="font-semibold flex items-center gap-2 text-sm">
                  <Info className="h-4 w-4 text-primary" />
                  Line Composition Breakdown
                </h5>
                
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex justify-between items-center p-2 rounded bg-background/50">
                    <span className="text-muted-foreground">Pure Code Lines</span>
                    <span className="font-semibold">{loc.pureCodeLines} ({Math.round((loc.pureCodeLines / loc.totalLines) * 100)}%)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-background/50">
                    <span className="text-muted-foreground">Comment-Only Lines</span>
                    <span className="font-semibold">{loc.commentLines} ({Math.round((loc.commentLines / loc.totalLines) * 100)}%)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-background/50">
                    <span className="text-muted-foreground">Mixed (Code + Comment)</span>
                    <span className="font-semibold">{loc.mixedLines} ({Math.round((loc.mixedLines / loc.totalLines) * 100)}%)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-background/50">
                    <span className="text-muted-foreground">Blank/Whitespace Lines</span>
                    <span className="font-semibold">{loc.blankLines} ({Math.round((loc.blankLines / loc.totalLines) * 100)}%)</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Code className="h-3 w-3 text-blue-500" />
                    What's Being Counted in Your Code
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="p-2 rounded bg-blue-500/10">
                      <p className="font-semibold text-blue-700 dark:text-blue-300 mb-1">Pure Code Lines:</p>
                      <p>Lines containing only executable code (statements, declarations, function calls, control structures). Example: <code className="bg-muted px-1 rounded">int x = 10;</code></p>
                    </div>
                    
                    <div className="p-2 rounded bg-green-500/10">
                      <p className="font-semibold text-green-700 dark:text-green-300 mb-1">Comment-Only Lines:</p>
                      <p>Lines with only comments. Includes <code className="bg-muted px-1 rounded">// single-line</code> and <code className="bg-muted px-1 rounded">/* multi-line */</code> comments. Preprocessor directives like <code className="bg-muted px-1 rounded">#include</code> are excluded.</p>
                    </div>
                    
                    <div className="p-2 rounded bg-purple-500/10">
                      <p className="font-semibold text-purple-700 dark:text-purple-300 mb-1">Mixed Lines:</p>
                      <p>Lines containing both code and comments. Example: <code className="bg-muted px-1 rounded">int sum = 0; // initialize</code></p>
                    </div>
                    
                    <div className="p-2 rounded bg-gray-500/10">
                      <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Blank Lines:</p>
                      <p>Lines containing only whitespace (spaces, tabs) or completely empty. Used for readability and code organization.</p>
                    </div>
                    
                    <div className="p-2 rounded bg-orange-500/10">
                      <p className="font-semibold text-orange-700 dark:text-orange-300 mb-1">Multi-line Comment Tracking:</p>
                      <p>Algorithm tracks <code className="bg-muted px-1 rounded">/*</code> opening and <code className="bg-muted px-1 rounded">*/</code> closing to accurately count comment blocks spanning multiple lines.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3 text-yellow-500" />
                    Maintainability Insights
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    {loc.commentDensity >= 15 && loc.commentDensity <= 30 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-green-500/10">
                        <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                        <p>Excellent comment density ({loc.commentDensity}%). Code is well-documented.</p>
                      </div>
                    ) : loc.commentDensity < 15 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-yellow-500/10">
                        <AlertCircle className="h-3 w-3 text-yellow-500 mt-0.5 shrink-0" />
                        <p>Low comment density ({loc.commentDensity}%). Consider adding more documentation.</p>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-start p-2 rounded bg-orange-500/10">
                        <AlertCircle className="h-3 w-3 text-orange-500 mt-0.5 shrink-0" />
                        <p>High comment density ({loc.commentDensity}%). Ensure comments add value.</p>
                      </div>
                    )}
                    
                    {loc.blankLines / loc.totalLines > 0.2 && (
                      <div className="flex gap-2 items-start p-2 rounded bg-blue-500/10">
                        <Info className="h-3 w-3 text-blue-500 mt-0.5 shrink-0" />
                        <p>Good use of whitespace ({Math.round((loc.blankLines / loc.totalLines) * 100)}%) improves readability.</p>
                      </div>
                    )}
                    
                    <p className="p-2 rounded bg-muted/50">
                      <strong>Code-to-Total Ratio:</strong> {Math.round((loc.codeLines / loc.totalLines) * 100)}% 
                      - {loc.codeLines / loc.totalLines > 0.7 ? 'Dense code' : 'Well-spaced code'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cyclomatic Complexity */}
  <Card className="relative rounded-xl border-2 border-border/70 border-l-4 border-l-rose-400/50 bg-card/80 shadow-xl hover:shadow-2xl transition-all duration-400">
  <CardHeader className="py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-primary" />
              <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-snug">
                Cyclomatic Complexity (McCabe)
              </CardTitle>
            </div>
            <Badge variant="outline" className={getRiskColor(cyclomatic.riskLevel)}>
              {cyclomatic.riskLevel} Risk
            </Badge>
          </div>
          <CardDescription>
            Measures the number of linearly independent paths through code
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {/* Complexity Radial Gauge */}
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="90%"
                  data={complexityGaugeData}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    background={{ fill: 'hsl(var(--muted))' }}
                  />
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-foreground text-3xl font-bold"
                  >
                    {cyclomatic.complexity}
                  </text>
                  <text
                    x="50%"
                    y="60%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-muted-foreground text-xs"
                  >
                    Complexity
                  </text>
                </RadialBarChart>
              </ChartContainer>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm">Decision Points</span>
                  <span className="font-bold">{cyclomatic.decisionPoints}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm">Independent Paths</span>
                  <span className="font-bold">{cyclomatic.independentPaths}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm">Recommended Tests</span>
                  <span className="font-bold text-primary">{cyclomatic.testCases}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Complexity Guidelines
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-green-500/10">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-muted-foreground">1-10:</span>
                  <span className="font-medium">Low risk, easy to test</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-yellow-500/10">
                  <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-muted-foreground">11-20:</span>
                  <span className="font-medium">Moderate risk</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-orange-500/10">
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                  <span className="text-muted-foreground">21-50:</span>
                  <span className="font-medium">High risk, consider refactoring</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-red-500/10">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-muted-foreground">50+:</span>
                  <span className="font-medium">Very high risk, needs refactoring</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  <strong>Formula:</strong> M = E - N + 2P<br />
                  <strong>Simplified:</strong> M = decision_points + 1
                </p>
              </div>
            </div>
          </div>

          {/* Expand/Collapse Button */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpandedCyclomatic(!expandedCyclomatic)}
              className="w-full justify-between hover:bg-primary/5"
            >
              <span className="text-sm font-medium">
                {expandedCyclomatic ? 'Hide' : 'Show'} Detailed Analysis
              </span>
              {expandedCyclomatic ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {/* Detailed Breakdown */}
          {expandedCyclomatic && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
              <div className="p-4 rounded-lg bg-muted/30 border border-border/30 space-y-3">
                <h5 className="font-semibold flex items-center gap-2 text-sm">
                  <Info className="h-4 w-4 text-primary" />
                  Complexity Analysis
                </h5>
                
                <div className="space-y-2 text-sm">
                  <div className="p-3 rounded bg-background/50">
                    <p className="text-muted-foreground mb-2">Decision Point Breakdown:</p>
                    <p className="text-xs">Found <strong>{cyclomatic.decisionPoints}</strong> decision points in your code</p>
                  </div>
                  
                  <div className="p-3 rounded bg-background/50">
                    <p className="text-muted-foreground mb-1">Testing Strategy:</p>
                    <p className="text-xs">Minimum {cyclomatic.testCases} test cases needed to achieve full branch coverage</p>
                  </div>
                </div>

                {cyclomatic?.cfg && (
                  <div className="pt-3 border-t border-border/30">
                    <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                      <GitBranch className="h-3 w-3 text-primary" />
                      Control Flow Graph (CFG)
                    </h6>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <div className="p-2 rounded bg-muted/50">Nodes (N): <strong>{cyclomatic.cfg.counts.N}</strong></div>
                        <div className="p-2 rounded bg-muted/50">Edges (E): <strong>{cyclomatic.cfg.counts.E}</strong></div>
                        <div className="p-2 rounded bg-muted/50">Components (P): <strong>{cyclomatic.cfg.counts.P}</strong></div>
                        <div className="p-2 rounded bg-muted/50">M = E − N + 2P: <strong>{cyclomatic.cfg.counts.M}</strong></div>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <Button size="sm" variant="outline" onClick={handleCopyDOT}>Copy DOT</Button>
                        <Button size="sm" variant="outline" onClick={handleDownloadDOT}>Download DOT</Button>
                        <Button size="sm" variant="outline" onClick={handleDownloadJSON}>Download JSON</Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                        <div className="p-2 rounded bg-background/50 border border-border/30 max-h-40 overflow-auto">
                          <p className="font-semibold text-foreground mb-1">Nodes</p>
                          <ul className="space-y-1">
                            {cyclomatic.cfg.nodes.map(n => (
                              <li key={n.id} className="font-mono">
                                <span className="text-primary mr-1">{n.id}</span> {n.label}
                                {n.lines && n.lines.length ? (
                                  <span className="text-muted-foreground"> (lines {n.lines.join(', ')})</span>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-2 rounded bg-background/50 border border-border/30 max-h-40 overflow-auto">
                          <p className="font-semibold text-foreground mb-1">Edges</p>
                          <ul className="space-y-1">
                            {cyclomatic.cfg.edges.map((e, idx) => (
                              <li key={idx} className="font-mono">
                                {e.from} → {e.to}{e.label ? ` [${e.label}]` : ''}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <GitBranch className="h-3 w-3 text-primary" />
                    What's Being Counted in Your Code
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="text-xs font-semibold mb-2">Each of the following adds +1 to complexity:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div className="p-2 rounded bg-blue-500/10">
                        <p className="font-semibold text-blue-700 dark:text-blue-300">Conditional Statements:</p>
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li><code className="bg-muted px-1 rounded">if</code> - each if statement</li>
                          <li><code className="bg-muted px-1 rounded">else if</code> - each else-if branch</li>
                          <li><code className="bg-muted px-1 rounded">?:</code> - ternary operators</li>
                        </ul>
                      </div>
                      
                      <div className="p-2 rounded bg-green-500/10">
                        <p className="font-semibold text-green-700 dark:text-green-300">Loop Constructs:</p>
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li><code className="bg-muted px-1 rounded">for</code> - each for loop</li>
                          <li><code className="bg-muted px-1 rounded">while</code> - each while loop</li>
                          <li><code className="bg-muted px-1 rounded">do-while</code> - each do-while loop</li>
                        </ul>
                      </div>
                      
                      <div className="p-2 rounded bg-purple-500/10">
                        <p className="font-semibold text-purple-700 dark:text-purple-300">Switch Cases:</p>
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li><code className="bg-muted px-1 rounded">case</code> - each case label</li>
                          <li><code className="bg-muted px-1 rounded">default</code> - not counted separately</li>
                        </ul>
                      </div>
                      
                      <div className="p-2 rounded bg-orange-500/10">
                        <p className="font-semibold text-orange-700 dark:text-orange-300">Logical Operators:</p>
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li><code className="bg-muted px-1 rounded">&&</code> - logical AND</li>
                          <li><code className="bg-muted px-1 rounded">||</code> - logical OR</li>
                        </ul>
                        <p className="mt-1 text-[10px] italic">Example: <code className="bg-muted px-1 rounded">if (a && b || c)</code> = 3 points</p>
                      </div>
                    </div>
                    
                    <div className="p-2 rounded bg-muted/50 border border-border/30 mt-2">
                      <p className="font-semibold mb-1">Formula Applied:</p>
                      <p><code className="bg-muted px-1 rounded">M = decision_points + 1</code></p>
                      <p className="mt-1">Your code: <strong>{cyclomatic.decisionPoints}</strong> decision points + 1 = <strong>{cyclomatic.complexity}</strong></p>
                    </div>
                    
                    <div className="p-2 rounded bg-yellow-500/10">
                      <p className="font-semibold text-yellow-700 dark:text-yellow-300 mb-1">⚠️ Not Counted:</p>
                      <p>Comments, preprocessor directives, function definitions, and pure declarations are ignored.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3 text-yellow-500" />
                    Refactoring Recommendations
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    {cyclomatic.complexity <= 10 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-green-500/10">
                        <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                        <p>Low complexity - Code is easy to understand, test, and maintain.</p>
                      </div>
                    ) : cyclomatic.complexity <= 20 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-yellow-500/10">
                        <AlertCircle className="h-3 w-3 text-yellow-500 mt-0.5 shrink-0" />
                        <p>Moderate complexity - Consider breaking into smaller functions. Look for repeated patterns.</p>
                      </div>
                    ) : cyclomatic.complexity <= 50 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-orange-500/10">
                        <AlertCircle className="h-3 w-3 text-orange-500 mt-0.5 shrink-0" />
                        <p>High complexity - Refactoring recommended. Use strategy pattern or lookup tables to reduce branching.</p>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-start p-2 rounded bg-red-500/10">
                        <XCircle className="h-3 w-3 text-red-500 mt-0.5 shrink-0" />
                        <p>Very high complexity - Immediate refactoring needed. Split into multiple functions with single responsibilities.</p>
                      </div>
                    )}
                    
                    <div className="p-2 rounded bg-muted/50">
                      <strong>Suggested Actions:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Extract complex conditionals into named functions</li>
                        <li>Replace nested if-else with switch statements or polymorphism</li>
                        <li>Use early returns to reduce nesting</li>
                        <li>Consider state machines for complex control flow</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Nesting Depth */}
  <Card className="relative rounded-xl border-2 border-border/70 border-l-4 border-l-purple-400/50 bg-card/80 shadow-xl hover:shadow-2xl transition-all duration-400">
  <CardHeader className="py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-snug">
                Nesting Depth Analysis
              </CardTitle>
            </div>
            <Badge variant="outline" className={getComplexityColor(nesting.complexity)}>
              {nesting.complexity}
            </Badge>
          </div>
          <CardDescription>
            Tracks the depth of nested control structures and code blocks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Maximum Depth</p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {nesting.maxDepth}
                  </p>
                </div>
                <Layers className="h-12 w-12 text-primary/30" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm">Average Depth</span>
                  <span className="font-bold">{nesting.averageDepth}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm">Deeply Nested Blocks</span>
                  <span className="font-bold text-orange-600 dark:text-orange-400">
                    {nesting.deeplyNestedBlocks}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Depth Distribution</h4>
              {/* Bar Chart for Nesting Distribution */}
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <RechartsBarChart data={nestingBarData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="depth" 
                    tick={{ fontSize: 11 }}
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <YAxis 
                    tick={{ fontSize: 11 }}
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {nestingBarData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="count"
                      position="top"
                      className="fill-foreground text-xs font-semibold"
                    />
                  </Bar>
                </RechartsBarChart>
              </ChartContainer>
              
              <div className="mt-4 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <p className="text-xs text-orange-700 dark:text-orange-300">
                  <strong>Best Practice:</strong> Keep nesting depth ≤ 4 levels for maintainability.
                  Deeply nested code is harder to understand and test.
                </p>
              </div>
            </div>
          </div>

          {/* Expand/Collapse Button */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpandedNesting(!expandedNesting)}
              className="w-full justify-between hover:bg-primary/5"
            >
              <span className="text-sm font-medium">
                {expandedNesting ? 'Hide' : 'Show'} Detailed Analysis
              </span>
              {expandedNesting ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {/* Detailed Breakdown */}
          {expandedNesting && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
              <div className="p-4 rounded-lg bg-muted/30 border border-border/30 space-y-3">
                <h5 className="font-semibold flex items-center gap-2 text-sm">
                  <Info className="h-4 w-4 text-primary" />
                  Nesting Depth Analysis
                </h5>
                
                <div className="space-y-2 text-sm">
                  <div className="p-3 rounded bg-background/50">
                    <p className="text-muted-foreground mb-2">Depth Metrics:</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>Maximum: <strong>{nesting.maxDepth}</strong> levels</div>
                      <div>Average: <strong>{nesting.averageDepth}</strong> levels</div>
                      <div>Problem Areas: <strong>{nesting.deeplyNestedBlocks}</strong> blocks</div>
                      <div>Complexity: <strong>{nesting.complexity}</strong></div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Layers className="h-3 w-3 text-primary" />
                    What's Being Tracked in Your Code
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="text-xs font-semibold mb-2">The algorithm tracks depth by counting opening/closing brackets:</p>
                    
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-blue-500/10">
                        <p className="font-semibold text-blue-700 dark:text-blue-300">Curly Braces <code className="bg-muted px-1 rounded">{'{}'}</code>:</p>
                        <p className="mt-1">Function bodies, if/else blocks, loops, switch statements</p>
                        <p className="text-[10px] mt-1 font-mono bg-muted/50 p-1 rounded">
                          if (x) {'{'} // depth 1<br/>
                          &nbsp;&nbsp;for (i) {'{'} // depth 2<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;while (y) {'{'} // depth 3
                        </p>
                      </div>
                      
                      <div className="p-2 rounded bg-green-500/10">
                        <p className="font-semibold text-green-700 dark:text-green-300">Parentheses <code className="bg-muted px-1 rounded">()</code>:</p>
                        <p className="mt-1">Function calls, expressions, control structure conditions</p>
                        <p className="text-[10px] mt-1 italic">Note: Only affects depth when containing significant code blocks</p>
                      </div>
                      
                      <div className="p-2 rounded bg-purple-500/10">
                        <p className="font-semibold text-purple-700 dark:text-purple-300">Square Brackets <code className="bg-muted px-1 rounded">[]</code>:</p>
                        <p className="mt-1">Array access, array declarations, subscript operations</p>
                      </div>
                    </div>
                    
                    <div className="p-2 rounded bg-muted/50 border border-border/30 mt-2">
                      <p className="font-semibold mb-1">How It's Calculated:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Start at depth 0 (file level)</li>
                        <li>Each opening bracket <code className="bg-muted px-1 rounded">{'{'}</code> increases depth by 1</li>
                        <li>Each closing bracket <code className="bg-muted px-1 rounded">{'}'}</code> decreases depth by 1</li>
                        <li>Track maximum depth reached across all lines</li>
                        <li>Calculate average depth across all non-zero depth lines</li>
                        <li>Count lines where depth exceeds 5 (deeply nested)</li>
                      </ul>
                    </div>
                    
                    <div className="p-2 rounded bg-orange-500/10">
                      <p className="font-semibold text-orange-700 dark:text-orange-300 mb-1">Example Problem:</p>
                      <p className="text-[10px] font-mono bg-muted/50 p-1 rounded">
                        if (a) {'{'} // 1<br/>
                        &nbsp;&nbsp;for (i) {'{'} // 2<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;if (b) {'{'} // 3<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;while (c) {'{'} // 4<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if (d) {'{'} // 5 ⚠️<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;switch (e) {'{'} // 6 🔴
                      </p>
                      <p className="mt-1">Depth 6 = Very Complex, hard to understand!</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3 text-yellow-500" />
                    Refactoring Strategies
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    {nesting.maxDepth <= 2 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-green-500/10">
                        <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                        <p>Excellent nesting depth - Code is flat and easy to follow.</p>
                      </div>
                    ) : nesting.maxDepth <= 4 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-blue-500/10">
                        <Info className="h-3 w-3 text-blue-500 mt-0.5 shrink-0" />
                        <p>Moderate nesting - Acceptable but watch for opportunities to flatten.</p>
                      </div>
                    ) : nesting.maxDepth <= 6 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-orange-500/10">
                        <AlertCircle className="h-3 w-3 text-orange-500 mt-0.5 shrink-0" />
                        <p>Deep nesting detected - Refactoring recommended to improve readability.</p>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-start p-2 rounded bg-red-500/10">
                        <XCircle className="h-3 w-3 text-red-500 mt-0.5 shrink-0" />
                        <p>Very deep nesting - Immediate refactoring needed. Code is difficult to understand.</p>
                      </div>
                    )}
                    
                    <div className="p-2 rounded bg-muted/50">
                      <strong>Recommended Techniques:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Use early returns/guard clauses to reduce nesting</li>
                        <li>Extract nested blocks into separate functions</li>
                        <li>Replace nested loops with array methods (map, filter, reduce)</li>
                        <li>Invert conditionals to flatten structure</li>
                        <li>Consider strategy pattern for complex nested logic</li>
                      </ul>
                    </div>

                    {nesting.deeplyNestedBlocks > 0 && (
                      <div className="p-2 rounded bg-yellow-500/10 border border-yellow-500/20">
                        <p><strong>⚠️ Warning:</strong> {nesting.deeplyNestedBlocks} deeply nested block{nesting.deeplyNestedBlocks > 1 ? 's' : ''} detected (depth &gt; 5). These are cognitive complexity hotspots.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Function Coupling */}
  <Card className="relative rounded-xl border-2 border-border/70 border-l-4 border-l-teal-400/50 bg-card/80 shadow-xl hover:shadow-2xl transition-all duration-400">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Network className="h-5 w-5 text-primary" />
              <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-snug">
                Function Coupling
              </CardTitle>
            </div>
            <Badge variant="outline" className={getCouplingColor(coupling.couplingLevel)}>
              {coupling.couplingLevel}
            </Badge>
          </div>
          <CardDescription>
            Measures inter-function dependencies and call relationships
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Total Functions</p>
              </div>
              <p className="text-2xl font-bold">{coupling.totalFunctions}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-blue-500" />
                <p className="text-sm text-muted-foreground">Function Calls</p>
              </div>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{coupling.functionCalls}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-purple-500" />
                <p className="text-sm text-muted-foreground">Unique Calls</p>
              </div>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {coupling.uniqueFunctionsCalled}
              </p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Avg Coupling</p>
              <p className="text-2xl font-bold text-primary">{coupling.averageCoupling}</p>
              <p className="text-xs text-muted-foreground">calls/function</p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Max Coupling</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{coupling.maxCoupling}</p>
              <p className="text-xs text-muted-foreground">highest calls</p>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Coupling Density</p>
              <p className="text-2xl font-bold">{coupling.couplingDensity}</p>
              <p className="text-xs text-muted-foreground">ratio</p>
            </div>
          </div>

          {/* Coupling Bar Chart */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3">Coupling Comparison</h4>
            <ChartContainer config={chartConfig} className="h-[150px] w-full">
              <RechartsBarChart data={couplingData} margin={{ top: 36, right: 10, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="metric" 
                  tick={{ fontSize: 12 }}
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis 
                  tick={{ fontSize: 11 }}
                  stroke="hsl(var(--muted-foreground))"
                />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {couplingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                  <LabelList
                    dataKey="value"
                    position="top"
                    offset={12}
                    className="fill-foreground text-xs font-semibold"
                  />
                </Bar>
              </RechartsBarChart>
            </ChartContainer>
          </div>

          {Object.keys(coupling.functionCallGraph).length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Network className="h-4 w-4" />
                Function Call Graph
              </h4>
              <div className="max-h-64 overflow-y-auto space-y-2 p-3 rounded-lg bg-muted/30 border border-border/50">
                {Object.entries(coupling.functionCallGraph).map(([func, calls]) => (
                  <div key={func} className="p-2 rounded bg-background/50 border border-border/30">
                    <p className="font-mono text-sm font-semibold text-primary mb-1">{func}()</p>
                    {calls.length > 0 ? (
                      <p className="text-xs text-muted-foreground ml-4">
                        → calls: {Array.from(new Set(calls)).join(', ')}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground ml-4 italic">No external calls</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              <strong>Loose coupling</strong> indicates good modularity and easier testing.
              <strong> High coupling</strong> suggests tight dependencies that may hinder maintenance.
            </p>
          </div>

          {/* Expand/Collapse Button */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpandedCoupling(!expandedCoupling)}
              className="w-full justify-between hover:bg-primary/5"
            >
              <span className="text-sm font-medium">
                {expandedCoupling ? 'Hide' : 'Show'} Detailed Analysis
              </span>
              {expandedCoupling ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {/* Detailed Breakdown */}
          {expandedCoupling && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
              <div className="p-4 rounded-lg bg-muted/30 border border-border/30 space-y-3">
                <h5 className="font-semibold flex items-center gap-2 text-sm">
                  <Info className="h-4 w-4 text-primary" />
                  Coupling Metrics Breakdown
                </h5>
                
                <div className="space-y-2 text-sm">
                  <div className="p-3 rounded bg-background/50">
                    <p className="text-muted-foreground mb-2">Coupling Statistics:</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>Total Functions: <strong>{coupling.totalFunctions}</strong></div>
                      <div>Total Calls: <strong>{coupling.functionCalls}</strong></div>
                      <div>Unique Targets: <strong>{coupling.uniqueFunctionsCalled}</strong></div>
                      <div>Avg Coupling: <strong>{coupling.averageCoupling}</strong></div>
                      <div>Max Coupling: <strong>{coupling.maxCoupling}</strong></div>
                      <div>Density: <strong>{coupling.couplingDensity}</strong></div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Network className="h-3 w-3 text-primary" />
                    What's Being Analyzed in Your Code
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="text-xs font-semibold mb-2">The algorithm identifies and tracks function relationships:</p>
                    
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-blue-500/10">
                        <p className="font-semibold text-blue-700 dark:text-blue-300">Step 1: Function Detection</p>
                        <p className="mt-1">Finds function definitions using pattern: <code className="bg-muted px-1 rounded">type functionName(params) {'{'}</code></p>
                        <p className="text-[10px] mt-1 font-mono bg-muted/50 p-1 rounded">
                          int calculate(int x) {'{'} // ✓ Found<br/>
                          void process() {'{'} // ✓ Found<br/>
                          double average(float a[]) {'{'} // ✓ Found
                        </p>
                        <p className="mt-1">Found <strong>{coupling.totalFunctions}</strong> function(s) in your code</p>
                      </div>
                      
                      <div className="p-2 rounded bg-green-500/10">
                        <p className="font-semibold text-green-700 dark:text-green-300">Step 2: Call Tracking</p>
                        <p className="mt-1">Identifies function calls: <code className="bg-muted px-1 rounded">functionName()</code> with parentheses</p>
                        <p className="text-[10px] mt-1 font-mono bg-muted/50 p-1 rounded">
                          result = calculate(x); // ✓ Call detected<br/>
                          process(); // ✓ Call detected<br/>
                          avg = average(data); // ✓ Call detected
                        </p>
                        <p className="mt-1">Detected <strong>{coupling.functionCalls}</strong> total function call(s)</p>
                      </div>
                      
                      <div className="p-2 rounded bg-purple-500/10">
                        <p className="font-semibold text-purple-700 dark:text-purple-300">Step 3: Scope Analysis</p>
                        <p className="mt-1">Tracks which function contains each call using brace-depth tracking</p>
                        <p className="text-[10px] mt-1 italic">Only counts calls made within function bodies (ignores global scope)</p>
                      </div>
                      
                      <div className="p-2 rounded bg-orange-500/10">
                        <p className="font-semibold text-orange-700 dark:text-orange-300">Step 4: Graph Construction</p>
                        <p className="mt-1">Builds directed graph: <code className="bg-muted px-1 rounded">caller → callee</code></p>
                        <p className="text-[10px] mt-1 font-mono bg-muted/50 p-1 rounded">
                          main() → calls: [process, calculate]<br/>
                          process() → calls: [average, display]<br/>
                          calculate() → calls: []
                        </p>
                      </div>
                    </div>
                    
                    <div className="p-2 rounded bg-muted/50 border border-border/30 mt-2">
                      <p className="font-semibold mb-1">Metrics Calculation:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li><strong>Average Coupling:</strong> Total calls ÷ Total functions = {coupling.averageCoupling}</li>
                        <li><strong>Max Coupling:</strong> Highest number of calls from a single function = {coupling.maxCoupling}</li>
                        <li><strong>Unique Functions Called:</strong> Distinct function names appearing in calls = {coupling.uniqueFunctionsCalled}</li>
                        <li><strong>Coupling Density:</strong> Unique calls ÷ Total functions = {coupling.couplingDensity}</li>
                      </ul>
                    </div>
                    
                    <div className="p-2 rounded bg-yellow-500/10">
                      <p className="font-semibold text-yellow-700 dark:text-yellow-300 mb-1">⚠️ Not Counted:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Standard library functions (printf, scanf, etc.)</li>
                        <li>Function pointer calls (unless explicitly named)</li>
                        <li>Recursive calls (function calling itself)</li>
                        <li>Calls outside function bodies</li>
                      </ul>
                    </div>
                    
                    {Object.keys(coupling.functionCallGraph).length > 0 && (
                      <div className="p-2 rounded bg-blue-500/10 mt-2">
                        <p className="font-semibold text-blue-700 dark:text-blue-300 mb-1">📊 Your Function Call Graph:</p>
                        <p>See the "Function Call Graph" section above for a complete mapping of which functions call which.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <h6 className="font-semibold text-xs mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3 text-yellow-500" />
                    Modularity Recommendations
                  </h6>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    {coupling.averageCoupling <= 2 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-green-500/10">
                        <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                        <p>Loose coupling - Functions are well-separated with minimal dependencies. Easy to test and modify.</p>
                      </div>
                    ) : coupling.averageCoupling <= 5 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-blue-500/10">
                        <Info className="h-3 w-3 text-blue-500 mt-0.5 shrink-0" />
                        <p>Moderate coupling - Acceptable level of interdependency. Monitor for increasing complexity.</p>
                      </div>
                    ) : coupling.averageCoupling <= 10 ? (
                      <div className="flex gap-2 items-start p-2 rounded bg-orange-500/10">
                        <AlertCircle className="h-3 w-3 text-orange-500 mt-0.5 shrink-0" />
                        <p>Tight coupling - Functions are highly interdependent. Consider refactoring to reduce dependencies.</p>
                      </div>
                    ) : (
                      <div className="flex gap-2 items-start p-2 rounded bg-red-500/10">
                        <XCircle className="h-3 w-3 text-red-500 mt-0.5 shrink-0" />
                        <p>Very tight coupling - Functions are tightly bound. Refactoring needed to improve modularity and testability.</p>
                      </div>
                    )}
                    
                    <div className="p-2 rounded bg-muted/50">
                      <strong>Decoupling Strategies:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Use dependency injection instead of direct function calls</li>
                        <li>Introduce interfaces/abstractions between modules</li>
                        <li>Extract common functionality into utility libraries</li>
                        <li>Apply facade pattern to hide complex subsystems</li>
                        <li>Use event-driven architecture for loose communication</li>
                      </ul>
                    </div>

                    {coupling.maxCoupling > coupling.averageCoupling * 2 && (
                      <div className="p-2 rounded bg-yellow-500/10 border border-yellow-500/20">
                        <p><strong>⚠️ Coupling Hotspot:</strong> Maximum coupling ({coupling.maxCoupling}) is significantly higher than average ({coupling.averageCoupling}). This function may be doing too much.</p>
                      </div>
                    )}

                    <div className="p-2 rounded bg-blue-500/10">
                      <p><strong>💡 Benefits of Loose Coupling:</strong></p>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Easier to test individual functions in isolation</li>
                        <li>Changes to one function less likely to break others</li>
                        <li>Better code reusability and modularity</li>
                        <li>Simpler to understand and maintain</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
