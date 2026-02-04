import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { YieldOpportunity } from '../data/mockYields';

interface YieldChartProps {
    yieldData: YieldOpportunity;
}

// Generate realistic looking trend data based on the base APY
const generateTrendData = (baseApy: number, days: number) => {
    let data = [];
    let currentApy = baseApy;
    for (let i = 0; i < days; i++) {
        // Random fluctuation
        const change = (Math.random() - 0.5) * 0.5;
        currentApy += change;
        data.push({
            day: `Day ${i + 1}`,
            apy: Math.max(0, currentApy) // Prevent negative APY
        });
    }
    return data;
};

export function YieldChart({ yieldData }: YieldChartProps) {
    const [timeRange, setTimeRange] = useState<'1D' | '7D' | '30D' | 'ALL'>('7D');

    const chartData = useMemo(() => {
        const daysMap = { '1D': 24, '7D': 7, '30D': 30, 'ALL': 90 };
        return generateTrendData(yieldData.apy, daysMap[timeRange]);
    }, [yieldData, timeRange]);

    return (
        <div style={{
            backgroundColor: 'var(--color-bg)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid var(--color-border)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                    APY Trend • <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>+1.2%</span> past 7d
                </div>
                <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--color-surface)', padding: '2px', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                    {['1D', '7D', '30D', 'ALL'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range as any)}
                            style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                padding: '4px 8px',
                                borderRadius: '6px',
                                backgroundColor: timeRange === range ? 'var(--color-surface-hover)' : 'transparent',
                                color: timeRange === range ? 'var(--color-text-main)' : 'var(--color-text-secondary)',
                                transition: 'all 0.2s'
                            }}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ height: '200px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorApy" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                        <XAxis
                            dataKey="day"
                            hide={true}
                        />
                        <YAxis
                            orientation="right"
                            tick={{ fontSize: 10, fill: '#606070' }}
                            axisLine={false}
                            tickLine={false}
                            domain={['auto', 'auto']}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#151621',
                                border: '1px solid var(--color-border)',
                                borderRadius: '8px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                                color: 'var(--color-text-main)'
                            }}
                            itemStyle={{ color: 'var(--color-primary)' }}
                            labelStyle={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}
                            formatter={(value: any) => [`${Number(value).toFixed(2)}%`, 'APY']}
                        />
                        <Area
                            type="monotone"
                            dataKey="apy"
                            stroke="var(--color-primary)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorApy)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div style={{ marginTop: '12px', padding: '12px', backgroundColor: 'rgba(0, 229, 255, 0.05)', borderRadius: '8px', fontSize: '13px', color: 'var(--color-text-secondary)', borderLeft: '3px solid var(--color-primary)' }}>
                <strong>AI Outlook:</strong> Yields are projected to remain stable with a slight upward trend due to increasing trading volume on the protocol.
            </div>
        </div>
    );
}
