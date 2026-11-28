'use client';
import { useId } from 'react';
import { Area, AreaChart, Line, LineChart, XAxis, Tooltip, ResponsiveContainer, YAxis, CartesianGrid } from 'recharts';
import { points } from '../lib/mock';

export function Sparkline({ seed, down = false, blue = false, width = 76, height = 30 }: {
  seed: number; down?: boolean; blue?: boolean; width?: number; height?: number;
}) {
  return <LineChart width={width} height={height} data={points(seed, down)} margin={{ top: 3, right: 2, bottom: 3, left: 2 }}>
    <Line type="monotone" dataKey="value" stroke={blue ? '#1f5bff' : down ? '#f04438' : '#12b76a'} strokeWidth={1.7} dot={false} isAnimationActive={false} />
  </LineChart>;
}

export function TrendChart({ token = false }: { token?: boolean }) {
  const id = useId();
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = points(token ? 2 : 7, false, 28).map(({ value }, i) => ({
    day: i % 4 === 0 ? labels[i / 4] : '', value: token ? +(value / 185).toFixed(3) : Math.round((value - 22) * 36),
  }));
  return <div className="trend-chart"><ResponsiveContainer width="100%" height="100%">
    <AreaChart data={data} margin={{ top: 12, right: 8, bottom: 0, left: 5 }}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1f5bff" stopOpacity={.23} /><stop offset="100%" stopColor="#1f5bff" stopOpacity={.015} /></linearGradient></defs>
      <CartesianGrid vertical={false} stroke="#e4e9f2" strokeDasharray="4 5" />
      <XAxis dataKey="day" interval={0} tickLine={false} axisLine={false} tick={{ fill: '#68748a', fontSize: 11 }} />
      <YAxis hide domain={['auto', 'auto']} />
      <Tooltip labelFormatter={() => token ? '$FLICK' : 'Portfolio P&L'} formatter={(value: number) => [`$${value}`, token ? 'Price' : 'P&L']} />
      <Area type="monotone" dataKey="value" stroke="#1f5bff" strokeWidth={2.5} fill={`url(#${id})`} isAnimationActive={false} />
    </AreaChart>
  </ResponsiveContainer></div>;
}
