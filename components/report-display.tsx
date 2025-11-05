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
import React, { useState } from 'react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Pie, PieChart as RechartsPieChart, Cell } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Button } from '@/components/ui/button';
import { CalculationTable } from './calculation-table';
import { TokenTable } from './token-table';


interface ReportDisplayProps {
  metrics: HalsteadMetrics;
  lineByLine: LineAnalysis[];
  distinctTokens: DistinctTokens;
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

export default function ReportDisplay({ metrics, lineByLine, distinctTokens }: ReportDisplayProps) {
  const [showDetails, setShowDetails] = useState(false);

  const baseCounts = [
    { name: 'n1 (Unique Ops)', value: metrics.n1, Icon: Briefcase },
    { name: 'N1 (Total Ops)', value: metrics.N1, Icon: Archive },
    { name: 'n2 (Unique Operands)', value: metrics.n2, Icon: FlaskConical },
    { name: 'N2 (Total Operands)', value: metrics.N2, Icon: Package },
    { name: 'n1* (Potential Ops)', value: metrics.n1_star, Icon: Atom, description: metrics.method === 'syntactic' ? "Single-occurrence" : "Theoretical Min" },
    { name: 'n2* (Potential Operands)', value: metrics.n2_star, Icon: Atom, description: metrics.method === 'syntactic' ? "Single-occurrence" : "Unique I/O" },
  ];

  const complexityChartData = [
    { name: 'Volume', value: metrics.volume },
    { name: 'Difficulty', value: metrics.difficulty },
    { name: 'Effort', value: metrics.effort },
  ];
  
  const compositionChartData = [
    { name: 'Total Operators', value: metrics.N1, fill: 'var(--color-operators)' },
    { name: 'Total Operands', value: metrics.N2, fill: 'var(--color-operands)' },
  ];

  const metricInfo = getMetricInfo(metrics);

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
                <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  <BarChart className="h-6 w-6 text-primary"/>Key Complexity Metrics
                </CardTitle>
                <CardDescription>A visual comparison of Volume, Difficulty, and Effort. Note that Effort may be on a much larger scale.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <RechartsBarChart data={complexityChartData} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} />
                        <XAxis type="number" hide />
                        <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="value" layout="vertical" radius={8}>
                           {complexityChartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={chartConfig[entry.name.toLowerCase() as keyof typeof chartConfig].color} />
                           ))}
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
                 <ChartContainer config={chartConfig} className="h-[250px] w-full" style={{
                    '--color-operators': 'hsl(var(--chart-4))',
                    '--color-operands': 'hsl(var(--chart-5))'
                 } as React.CSSProperties}>
                    <RechartsBarChart data={compositionChartData} layout="horizontal" margin={{ left: 10, right: 10 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" type="category" tickLine={false} axisLine={false} />
                        <YAxis type="number" hide />
                        <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="value" radius={8}>
                            {compositionChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </RechartsBarChart>
                 </ChartContainer>
            </CardContent>
        </Card>
      </div>

      <Card className="max-w-4xl mx-auto glass border-border/50 shadow-xl pulse-glow animate-in zoom-in duration-700">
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
          <Button variant="outline" onClick={() => setShowDetails(!showDetails)}>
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

    </section>
  );
}
