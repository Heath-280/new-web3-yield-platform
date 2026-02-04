import { useEffect, useState } from 'react';
import type { YieldOpportunity, RiskLevel } from '../data/mockYields';
import { ArrowUpRight, TrendingUp, TrendingDown, Minus, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LiveIndicator } from './LiveIndicator';

interface YieldTableProps {
    data: YieldOpportunity[];
    onSelect: (item: YieldOpportunity) => void;
    onSetAlert?: (item: YieldOpportunity) => void;
}

const RiskBadge = ({ level }: { level: RiskLevel }) => {
    const colors = {
        Low: { bg: 'rgba(0, 230, 118, 0.1)', text: '#00e676', border: 'rgba(0, 230, 118, 0.3)' },
        Medium: { bg: 'rgba(255, 234, 0, 0.1)', text: '#ffea00', border: 'rgba(255, 234, 0, 0.3)' },
        High: { bg: 'rgba(255, 23, 68, 0.1)', text: '#ff1744', border: 'rgba(255, 23, 68, 0.3)' },
    };
    const style = colors[level];
    return (
        <span style={{
            backgroundColor: style.bg,
            color: style.text,
            border: `1px solid ${style.border}`,
            padding: '4px 10px',
            borderRadius: '16px',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.5px',
            textTransform: 'uppercase'
        }}>
            {level}
        </span>
    );
};

const OutlookIcon = ({ outlook }: { outlook: string }) => {
    if (outlook === 'Positive') return <TrendingUp size={16} color="var(--color-success)" />;
    if (outlook === 'Negative') return <TrendingDown size={16} color="var(--color-danger)" />;
    return <Minus size={16} color="var(--color-text-tertiary)" />;
};

const CountUp = ({ value, duration = 1 }: { value: number, duration?: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percent = Math.min(progress / (duration * 1000), 1);

            // Ease out quart
            const ease = 1 - Math.pow(1 - percent, 4);

            setCount(value * ease);

            if (progress < duration * 1000) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [value, duration]);

    return <span>{count.toFixed(2)}</span>;
};

export function YieldTable({ data, onSelect, onSetAlert }: YieldTableProps) {
    return (
        <div style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: '16px',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)',
            overflow: 'hidden'
        }}>
            {/* Table Header with Live Indicator */}
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                <LiveIndicator />
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>ASSET</th>
                        <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>PROTOCOL</th>
                        <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>APY</th>
                        <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>TVL</th>
                        <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>RISK</th>
                        <th style={{ textAlign: 'center', padding: '16px 24px', fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>OUTLOOK</th>
                        <th style={{ padding: '16px 24px' }}></th>
                    </tr>
                </thead>
                <tbody>
                    <AnimatePresence>
                        {data.map((item, index) => (
                            <motion.tr
                                key={item.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => onSelect(item)}
                                style={{
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--color-border)',
                                }}
                                className="table-row-hover"
                            >
                                <td style={{ padding: '16px 24px' }}>
                                    <div style={{ fontWeight: 600, color: 'var(--color-text-main)', fontSize: '15px' }}>{item.name}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{item.chain}</div>
                                </td>
                                <td style={{ padding: '16px 24px', color: 'var(--color-text-secondary)' }}>
                                    {item.protocol}
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'right', fontFamily: 'monospace', fontWeight: 600, color: 'var(--color-success)', fontSize: '16px' }}>
                                    <CountUp value={item.apy} />%
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'right', color: 'var(--color-text-secondary)' }}>
                                    ${(item.tvl / 1000000).toFixed(0)}M
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                                    <RiskBadge level={item.risk} />
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                                        <OutlookIcon outlook={item.outlook} />
                                    </div>
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
                                        {onSetAlert && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onSetAlert(item);
                                                }}
                                                style={{
                                                    color: 'var(--color-text-secondary)',
                                                    padding: '6px',
                                                    borderRadius: '6px',
                                                    display: 'flex',
                                                    transition: 'all 0.2s'
                                                }}
                                                title="Set Alert"
                                                className="action-btn"
                                            >
                                                <Bell size={16} />
                                            </button>
                                        )}
                                        <button
                                            className="analyze-btn"
                                            style={{
                                                color: 'var(--color-primary)',
                                                fontWeight: 500,
                                                fontSize: '13px',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '4px',
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: 'rgba(0, 229, 255, 0.05)',
                                                border: '1px solid transparent',
                                                transition: 'all 0.2s'
                                            }}>
                                            Analyze <ArrowUpRight size={14} />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </AnimatePresence>
                </tbody>
            </table>
            <style>{`
            .table-row-hover {
                background-color: transparent;
                transition: background-color 0.2s;
            }
            .table-row-hover:hover {
                background-color: var(--color-surface-hover) !important;
            }
            .action-btn:hover {
                color: var(--color-primary) !important;
                background-color: rgba(0, 229, 255, 0.1);
            }
            .analyze-btn:hover {
                background-color: rgba(0, 229, 255, 0.15) !important;
                border-color: rgba(0, 229, 255, 0.3) !important;
                box-shadow: 0 0 10px rgba(0, 229, 255, 0.1);
            }
        `}</style>
        </div>
    );
}
