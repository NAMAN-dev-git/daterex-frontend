import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import type { ForecastPoint } from '@/data/mock2';

interface Props {
  data: ForecastPoint[];
}

export function ForecastChart({ data }: Props) {
  // Prepare an "uncertainty band" value that Recharts can stack as Area:
  // lower + (upper - lower) drawn as two-layer stack (lower transparent).
  const enriched = data.map((d) => ({
    ...d,
    band: d.lower !== null && d.upper !== null ? d.upper - d.lower : null,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={enriched} margin={{ top: 12, right: 16, bottom: 0, left: -8 }}>
        <defs>
          <linearGradient id="fcBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.22} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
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
          tickFormatter={(v) => `$${v}k`}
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
          formatter={(v, name) => {
            if (v === null || v === undefined) return ['—', name];
            return [`$${v}k`, name];
          }}
        />
        <ReferenceLine x="Aug" stroke="#94A3B8" strokeDasharray="4 4" label={{ value: 'Today', fill: '#64748B', fontSize: 11, position: 'top' }} />
        {/* Lower baseline (transparent) so band stacks correctly */}
        <Area type="monotone" dataKey="lower" stroke="transparent" fill="transparent" stackId="band" />
        <Area type="monotone" dataKey="band" stroke="transparent" fill="url(#fcBand)" stackId="band" name="Confidence band" />
        <Line
          type="monotone"
          dataKey="actual"
          stroke="#0F172A"
          strokeWidth={2.5}
          dot={{ r: 3, fill: '#0F172A' }}
          name="Actual"
        />
        <Line
          type="monotone"
          dataKey="forecast"
          stroke="#2563EB"
          strokeWidth={2.5}
          strokeDasharray="5 4"
          dot={{ r: 3, fill: '#2563EB' }}
          name="Forecast"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
