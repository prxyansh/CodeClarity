'use client';

import type { HalsteadMetrics, LineAnalysis, DistinctTokens } from '@/lib/halstead';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Calculator,
  BrainCircuit,
  Ruler,
  Sigma,
  Box,
  Scaling,
  Zap,
  Gauge,
  FlaskConical,
  Bug,
  Lightbulb,
  Languages,
  Clock,
  Briefcase,
  GitCommitHorizontal,
  Target,
  Info,
  Package,
  Archive,
  BarChart,
  PieChart,
  Atom,
  Eye,
  EyeOff,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Pie, PieChart as RechartsPieChart, Cell, LabelList, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Line, LineChart } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Button } from '@/components/ui/button';
import { CalculationTable } from './calculation-table';
import { TokenTable } from './token-table';
import { AdditionalMetrics } from './additional-metrics';
import { formatNumber } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import type { LOCMetrics, CyclomaticMetrics, NestingMetrics, CouplingMetrics } from '@/lib/halstead';


interface ReportDisplayProps {
  metrics: HalsteadMetrics;
  lineByLine: LineAnalysis[];
  distinctTokens: DistinctTokens;
  loc: LOCMetrics;
  cyclomatic: CyclomaticMetrics;
  nesting: NestingMetrics;
  coupling: CouplingMetrics;
}

const getMetricInfo = (metrics: HalsteadMetrics): {
  key: keyof Omit<HalsteadMetrics, 'n1' | 'n2' | 'N1' | 'N2' | 'n1_star' | 'n2_star' | 'method'>;
  name: string;
  formula: React.ReactNode;
  Icon: React.ElementType;
  description?: React.ReactNode;
}[] => [
  { key: 'vocabulary', name: 'Program Vocabulary (η)', formula: <>n₁ + n₂</>, Icon: BrainCircuit },
  { key: 'length', name: 'Program Length (N)', formula: <>N₁ + N₂</>, Icon: Ruler },
  { key: 'calculatedLength', name: 'Estimated Length (N̂)', formula: <>n₁log₂(n₁) + n₂log₂(n₂)</>, Icon: Sigma },
  { key: 'volume', name: 'Volume (V)', formula: <>N * log₂(η)</>, Icon: Box },
  { key: 'difficulty', name: 'Difficulty (D)', formula: <>(n₁/2) * (N₂/n₂)</>, Icon: Scaling },
  { key: 'effort', name: 'Effort (E)', formula: <>D * V</>, Icon: Zap },
  { key: 'time', name: 'Time to Program (T)', formula: 'E / 18', Icon: Clock },
  { key: 'bugs', name: 'Delivered Bugs (B)', formula: <>E<sup>2/3</sup> / 3000</>, Icon: Bug },
  {
    key: 'potentialVolume',
    name: 'Potential Volume (V*)',
    formula: <>(n₁* + n₂*) * log₂(n₁* + n₂*)</>,
    Icon: Atom,
    description: metrics.method === 'syntactic' 
      ? 'Based on single-occurrence tokens (n₁*, n₂*).' 
      : 'Assumes n₁*=2 and n₂* is unique I/O parameters.'
  },
  { key: 'programLevel', name: 'Program Level (L\')', formula: <>1 / D</>, Icon: GitCommitHorizontal },
  { key: 'intelligenceContent', name: 'Intelligence Content (I)', formula: "L' * V", Icon: Lightbulb },
  { key: 'languageLevel', name: 'Language Level (λ)', formula: <>(L')² * V</>, Icon: Languages },
  { key: 'trueProgramLevel', name: 'True Program Level (L)', formula: 'V* / V', Icon: Target },
];

const MetricCard = ({
  name,
  value,
  formula,
  Icon,
  description
}: {
  name: string;
  value: number;
  formula: React.ReactNode;
  Icon: React.ElementType;
  description?: React.ReactNode;
}) => (
  <Card className="group flex flex-col justify-between shadow-md hover:shadow-2xl transition-all duration-300 border-border/50 hover:border-primary/50 hover:scale-[1.02] hover:-translate-y-1">
    <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{name}</CardTitle>
      <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:scale-110 transition-all" />
    </CardHeader>
    <CardContent>
      <div className="text-4xl font-bold font-headline bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
        {value.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
      </div>
      <p className="text-xs text-muted-foreground font-mono mt-1 flex items-center gap-1">
        <Calculator className="h-3 w-3" /> {formula}
      </p>
      {description && (
          <p className="text-xs text-muted-foreground font-mono mt-1 flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 shrink-0" /> <span className="flex-1">{description}</span>
          </p>
      )}
    </CardContent>
  </Card>
);

const chartConfig = {
    volume: { label: 'Volume', color: 'hsl(var(--chart-1))' },
    difficulty: { label: 'Difficulty', color: 'hsl(var(--chart-2))' },
    effort: { label: 'Effort', color: 'hsl(var(--chart-3))' },
    operators: { label: 'Operators', color: 'hsl(var(--chart-4))' },
    operands: { label: 'Operands', color: 'hsl(var(--chart-5))' },
};

export default function ReportDisplay({ metrics, lineByLine, distinctTokens, loc, cyclomatic, nesting, coupling }: ReportDisplayProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showAdditionalMetrics, setShowAdditionalMetrics] = useState(false);
  const [logScale, setLogScale] = useState(false);

  const baseCounts = [
    { name: 'n1 (Unique Ops)', value: metrics.n1, Icon: Briefcase },
    { name: 'N1 (Total Ops)', value: metrics.N1, Icon: Archive },
    { name: 'n2 (Unique Operands)', value: metrics.n2, Icon: FlaskConical },
    { name: 'N2 (Total Operands)', value: metrics.N2, Icon: Package },
    { name: 'n1* (Potential Ops)', value: metrics.n1_star, Icon: Atom, description: metrics.method === 'syntactic' ? "Single-occurrence" : "Theoretical Min" },
    { name: 'n2* (Potential Operands)', value: metrics.n2_star, Icon: Atom, description: metrics.method === 'syntactic' ? "Single-occurrence" : "Unique I/O" },
  ];

  const complexityChartDataRaw = useMemo(() => ([
    { key: 'volume', name: 'Volume', value: metrics.volume },
    { key: 'difficulty', name: 'Difficulty', value: metrics.difficulty },
    { key: 'effort', name: 'Effort', value: metrics.effort },
  ]), [metrics.volume, metrics.difficulty, metrics.effort]);

  const complexityChartData = useMemo(() => {
    const scale = (v: number) => (logScale ? Math.log10(v + 1) : v);
    return complexityChartDataRaw.map(d => ({
      ...d,
      displayValue: scale(d.value),
      rawValue: d.value,
      label: formatNumber(d.value, { abbreviate: true }),
      fill: chartConfig[d.key as keyof typeof chartConfig]?.color,
    }));
  }, [complexityChartDataRaw, logScale]);
  
  const compositionChartData = useMemo(() => ([
    { name: 'Total Operators', value: metrics.N1, fill: 'var(--color-operators)', label: formatNumber(metrics.N1, { abbreviate: true }) },
    { name: 'Total Operands', value: metrics.N2, fill: 'var(--color-operands)', label: formatNumber(metrics.N2, { abbreviate: true }) },
  ]), [metrics.N1, metrics.N2]);

  const metricInfo = getMetricInfo(metrics);

  const nTotal = metrics.N1 + metrics.N2 || 1;
  const n1Percent = Math.round((metrics.N1 / nTotal) * 100);
  const n2Percent = 100 - n1Percent;

  // Line-by-line density chart data (sample every Nth line for performance)
  const densityChartData = useMemo(() => {
    const step = Math.max(1, Math.floor(lineByLine.length / 50)); // Max 50 points
    return lineByLine
      .filter((_, idx) => idx % step === 0)
      .map(line => ({
        line: line.lineNumber,
        operators: line.operatorCount,
        operands: line.operandCount,
        total: line.operatorCount + line.operandCount,
      }));
  }, [lineByLine]);

  // Radar chart: normalize metrics to 0-100 scale for visual balance
  const radarChartData = useMemo(() => {
    const normalize = (value: number, max: number) => Math.min(100, (value / max) * 100);
    const maxVol = Math.max(metrics.volume, 1000);
    const maxDiff = Math.max(metrics.difficulty, 50);
    const maxEffort = Math.max(metrics.effort, 50000);
    const maxLevel = 1; // programLevel is 0-1

    return [
      { metric: 'Volume', value: normalize(metrics.volume, maxVol), fullMark: 100 },
      { metric: 'Difficulty', value: normalize(metrics.difficulty, maxDiff), fullMark: 100 },
      { metric: 'Effort', value: normalize(metrics.effort, maxEffort), fullMark: 100 },
      { metric: 'Level', value: metrics.programLevel * 100, fullMark: 100 },
      { metric: 'Vocabulary', value: normalize(metrics.vocabulary, 100), fullMark: 100 },
    ];
  }, [metrics]);

  return (
    <section className="space-y-8 animate-in fade-in-0 duration-500">
      <div className="text-center space-y-2 animate-in slide-in-from-top duration-700">
        <h2 className="text-3xl md:text-4xl font-headline font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Analysis Report
        </h2>
        <p className="text-muted-foreground">
          Metrics calculated using the <span className="font-semibold text-primary">{metrics.method === 'syntactic' ? "Syntactic (Professor's) Model" : "Algorithmic (Theoretical) Model"}</span>.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto stagger-fade-in">
        <Card className="glass border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      <BarChart className="h-6 w-6 text-primary"/>Key Complexity Metrics
                    </CardTitle>
                    <CardDescription>A visual comparison of Volume, Difficulty, and Effort. Toggle log scale if Effort dominates.</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Linear</span>
                    <Switch checked={logScale} onCheckedChange={setLogScale} aria-label="Toggle log scale for complexity chart" />
                    <span className="text-xs text-muted-foreground">Log</span>
                  </div>
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full" role="img" aria-label="Bar chart of Volume, Difficulty, and Effort">
                    <RechartsBarChart data={complexityChartData} layout="vertical" margin={{ left: 20, right: 64, top: 8, bottom: 8 }}>
                        <defs>
                          <linearGradient id="grad-volume" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor={chartConfig.volume.color} stopOpacity={0.95} />
                            <stop offset="100%" stopColor={chartConfig.volume.color} stopOpacity={0.65} />
                          </linearGradient>
                          <linearGradient id="grad-difficulty" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor={chartConfig.difficulty.color} stopOpacity={0.95} />
                            <stop offset="100%" stopColor={chartConfig.difficulty.color} stopOpacity={0.65} />
                          </linearGradient>
                          <linearGradient id="grad-effort" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor={chartConfig.effort.color} stopOpacity={0.95} />
                            <stop offset="100%" stopColor={chartConfig.effort.color} stopOpacity={0.65} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} />
                        <XAxis type="number" hide />
                        <Tooltip
                          cursor={{fill: 'hsl(var(--muted))'}}
                          content={<ChartTooltipContent hideLabel formatter={(val, name, item) => item?.payload?.rawValue?.toLocaleString?.() ?? val} />}
                        />
                        <Bar dataKey="displayValue" layout="vertical" radius={8} className="[&_rect]:drop-shadow-sm">
                           {complexityChartData.map((entry, index) => {
                              const gradId = `grad-${entry.key}`
                              return (
                                <Cell key={`cell-${index}`} fill={`url(#${gradId})`} />
                              )
                           })}
                  <LabelList dataKey="label" position="right" offset={12} className="font-mono text-[10px] fill-muted-foreground" />
                        </Bar>
                    </RechartsBarChart>
                </ChartContainer>
            </CardContent>
        </Card>
         <Card className="glass border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  <PieChart className="h-6 w-6 text-primary"/>Operator vs. Operand Counts
                </CardTitle>
                <CardDescription>Total counts of operators (N1) versus operands (N2) in the source code.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="relative">
                   <ChartContainer config={chartConfig} className="h-[260px] w-full" role="img" aria-label="Donut chart comparing N1 and N2 totals" style={{
                      '--color-operators': 'hsl(var(--chart-4))',
                      '--color-operands': 'hsl(var(--chart-5))'
                   } as React.CSSProperties}>
                      <RechartsPieChart>
                        <Tooltip content={<ChartTooltipContent hideLabel formatter={(val, name) => `${name}: ${Number(val).toLocaleString()}`} />} />
                        <Pie
                          data={compositionChartData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={84}
                          outerRadius={98}
                          paddingAngle={2}
                          strokeWidth={2}
                          isAnimationActive
                        >
                          {compositionChartData.map((entry, index) => (
                            <Cell key={`cell-donut-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                      </RechartsPieChart>
                   </ChartContainer>
                   <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                      <div className="text-center w-[70%]">
                        <div className="text-[11px] text-muted-foreground whitespace-normal leading-snug">Operators vs Operands</div>
                        <div className="text-2xl font-headline font-bold leading-tight">
                          {n1Percent}% <span className="text-muted-foreground">/</span> {n2Percent}%
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground">
                          N1 {formatNumber(metrics.N1, { abbreviate: true })} · N2 {formatNumber(metrics.N2, { abbreviate: true })}
                        </div>
                      </div>
                   </div>
                 </div>
            </CardContent>
        </Card>
      </div>

      {/* New modern charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto stagger-fade-in">
        <Card className="glass border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <GitCommitHorizontal className="h-6 w-6 text-primary"/>
              Code Density Flow
            </CardTitle>
            <CardDescription>Operator and operand distribution across lines of code.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[260px] w-full" role="img" aria-label="Area chart showing code density">
              <AreaChart data={densityChartData} margin={{ left: 12, right: 12, top: 12, bottom: 24 }}>
                <defs>
                  <linearGradient id="grad-operators" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-operators)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-operators)" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="grad-operands" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-operands)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-operands)" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted" />
                <XAxis 
                  dataKey="line" 
                  label={{ value: 'Line Number', position: 'insideBottom', offset: -8 }}
                  tick={{ fontSize: 10 }}
                  className="text-muted-foreground"
                />
                <YAxis 
                  tick={{ fontSize: 10 }}
                  className="text-muted-foreground"
                />
                <Tooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="operators" 
                  stroke="var(--color-operators)" 
                  fillOpacity={1} 
                  fill="url(#grad-operators)" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="operands" 
                  stroke="var(--color-operands)" 
                  fillOpacity={1} 
                  fill="url(#grad-operands)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="glass border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <Target className="h-6 w-6 text-primary"/>
              Metric Balance Radar
            </CardTitle>
            <CardDescription>Normalized view of key Halstead dimensions (0-100 scale).</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[240px] w-full" role="img" aria-label="Radar chart of metric balance">
              <RadarChart data={radarChartData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                <PolarGrid className="stroke-muted" />
                <PolarAngleAxis 
                  dataKey="metric" 
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                <Radar 
                  name="Metrics" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Tooltip content={<ChartTooltipContent />} />
              </RadarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card id="base-counts-section" className="max-w-4xl mx-auto glass border-border/50 shadow-xl pulse-glow animate-in zoom-in duration-700">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <Gauge className="h-6 w-6 text-primary" />Base Counts
            </CardTitle>
            <CardDescription>The fundamental operator and operand counts from the source code. Potential counts (n*) vary by the selected model.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {baseCounts.map(({ name, value, Icon, description }) => (
                <div key={name} className="bg-gradient-to-br from-muted/50 to-muted/30 p-4 rounded-lg flex flex-col justify-center items-center hover:shadow-lg hover:scale-105 transition-all duration-300 border border-border/30">
                    <Icon className="h-6 w-6 text-primary mb-2" />
                    <p className="text-2xl font-bold font-mono bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{value}</p>
                    <p className="text-xs text-muted-foreground">{name}</p>
                    {description && <p className="text-[10px] text-muted-foreground/70">({description})</p>}
                </div>
            ))}
           </div>
        </CardContent>
      </Card>

      <div className="max-w-7xl mx-auto animate-in slide-in-from-bottom duration-700">
        <h3 className="text-2xl md:text-3xl font-headline font-bold text-center mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Calculated Halstead Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger-fade-in">
            {metricInfo.map((metric) => (
            <MetricCard
                key={metric.key}
                name={metric.name}
                value={metrics[metric.key] as number}
                formula={metric.formula}
                Icon={metric.Icon}
                description={metric.description}
            />
            ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center">
          <Button 
            variant="outline" 
            onClick={() => setShowDetails(!showDetails)}
            className="transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:border-primary/50 active:scale-95"
          >
              {showDetails ? <EyeOff className="mr-2" /> : <Eye className="mr-2" />}
              {showDetails ? 'Hide' : 'Show'} Calculation Details
          </Button>
      </div>

      {showDetails && (
        <div className="space-y-12">
            <TokenTable distinctTokens={distinctTokens} />
            <CalculationTable lineByLine={lineByLine} />
        </div>
      )}

      {/* Additional Complexity Metrics */}
        <div className="max-w-7xl mx-auto text-center">
            <Button 
              variant="outline" 
              onClick={() => setShowAdditionalMetrics(!showAdditionalMetrics)}
              className="transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:border-primary/50 active:scale-95"
            >
                {showAdditionalMetrics ? <EyeOff className="mr-2" /> : <Eye className="mr-2" />}
                {showAdditionalMetrics ? 'Hide' : 'Show'} Additional Complexity Metrics
            </Button>
        </div>

        {showAdditionalMetrics && (
          <AdditionalMetrics 
            loc={loc}
            cyclomatic={cyclomatic}
            nesting={nesting}
            coupling={coupling}
          />
        )}

    </section>
  );
}
