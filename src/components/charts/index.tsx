import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

import type { PieProps } from 'recharts';

export interface ChartPoint {
  month: string;
  revenue: number;
  profit: number;
}

interface RevenueChartProps {
  data: ChartPoint[];
}

const currency = (v: number) => `$${v}k`;

export function RevenueVsProfitChart({ data }: RevenueChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 8, bottom: 0, left: -12 }}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#0F172A" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.32} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#64748B', fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#64748B', fontSize: 12 }}
          tickFormatter={currency}
          width={48}
        />
        <RTooltip
          cursor={{ stroke: '#CBD5E1', strokeDasharray: '3 3' }}
          contentStyle={{
            borderRadius: 12,
            border: '1px solid #E5E7EB',
            boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
            fontSize: 12,
          }}
          formatter={(v: number, name) => [`$${v}k`, name === 'revenue' ? 'Revenue' : 'Profit']}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#0F172A"
          strokeWidth={2.5}
          fill="url(#revGrad)"
          activeDot={{ r: 4, fill: '#0F172A' }}
        />
        <Area
          type="monotone"
          dataKey="profit"
          stroke="#2563EB"
          strokeWidth={2.5}
          fill="url(#profGrad)"
          activeDot={{ r: 4, fill: '#2563EB' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface RegionalChartProps {
  data: { region: string; revenue: number; growth: number }[];
}

export function RegionalPerformanceChart({ data }: RegionalChartProps) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 8, right: 24, bottom: 0, left: 16 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
        <XAxis
          type="number"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#64748B', fontSize: 12 }}
          tickFormatter={(v) => `$${v}k`}
        />
        <YAxis
          type="category"
          dataKey="region"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#0F172A', fontSize: 12, fontWeight: 500 }}
          width={110}
        />
        <RTooltip
          cursor={{ fill: 'rgba(37,99,235,0.06)' }}
          contentStyle={{
            borderRadius: 12,
            border: '1px solid #E5E7EB',
            boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
            fontSize: 12,
          }}
          formatter={(v: number) => [`$${v}k`, 'Revenue']}
        />
        <Bar
          dataKey="revenue"
          radius={[6, 6, 6, 6]}
          onMouseEnter={(_, i) => setActive(data[i]?.region ?? null)}
          onMouseLeave={() => setActive(null)}
        >
          {data.map((d) => (
            <Cell
              key={d.region}
              fill={active === d.region ? '#2563EB' : '#0F172A'}
              opacity={active && active !== d.region ? 0.4 : 1}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface ProductMixChartProps {
  data: { name: string; value: number; color: string }[];
}

const renderLabel: PieProps['label'] = ({ percent }) =>
  `${Math.round((percent ?? 0) * 100)}%`;

export function ProductMixChart({ data }: ProductMixChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={54}
          outerRadius={84}
          paddingAngle={3}
          stroke="none"
          label={renderLabel}
          labelLine={false}
        >
          {data.map((d) => (
            <Cell key={d.name} fill={d.color} />
          ))}
        </Pie>
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          wrapperStyle={{ fontSize: 12, color: '#64748B' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface SparkProps {
  data: number[];
  color?: string;
}

export function Sparkline({ data, color = '#0F172A' }: SparkProps) {
  const points = data.map((v, i) => ({ x: i, y: v }));
  return (
    <ResponsiveContainer width="100%" height={48}>
      <AreaChart data={points} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="y"
          stroke={color}
          strokeWidth={2}
          fill={`url(#spark-${color.replace('#', '')})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
