import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import type { YieldOpportunity } from '../data/mockYields';
import { YieldChart } from './YieldChart';

interface AnalysisPanelProps {
    isOpen: boolean;
    onClose: () => void;
    data: YieldOpportunity | null;
}

export function AnalysisPanel({ isOpen, onClose, data }: AnalysisPanelProps) {
    const panelRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside (on overlay)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        if (isOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && data && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.6)', // Darker overlay
                            zIndex: 150,
                            backdropFilter: 'blur(4px)'
                        }}
                    />

                    {/* Sliding Panel */}
                    <motion.div
                        ref={panelRef}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '600px',
                            maxWidth: '100%',
                            backgroundColor: '#151621', // Dark surface
                            boxShadow: '-8px 0 32px rgba(0,0,0,0.5)',
                            zIndex: 200,
                            display: 'flex',
                            flexDirection: 'column',
                            borderLeft: '1px solid var(--color-border)'
                        }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: '24px',
                            borderBottom: '1px solid var(--color-border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            backgroundColor: 'rgba(21, 22, 33, 0.95)'
                        }}>
                            <div>
                                <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-main)', marginBottom: '4px' }}>
                                    Yield Analysis
                                </h2>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Sparkles size={14} color="var(--color-primary)" />
                                    <span style={{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: 500 }}>AI Powered Insight</span>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                style={{
                                    padding: '8px',
                                    borderRadius: '50%',
                                    color: 'var(--color-text-secondary)',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-surface-hover)'; e.currentTarget.style.color = 'var(--color-text-main)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Content Scroll Area */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>

                            {/* Asset Header */}
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
                                <div>
                                    <h1 style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '4px' }}>{data.apy.toFixed(2)}% <span style={{ fontSize: '16px', fontWeight: 500, color: 'var(--color-text-tertiary)' }}>APY</span></h1>
                                    <div style={{ fontSize: '16px', color: 'var(--color-text-secondary)' }}>{data.name} on {data.protocol}</div>
                                </div>
                                <div style={{
                                    padding: '6px 12px',
                                    borderRadius: '20px',
                                    backgroundColor: data.risk === 'Low' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 234, 0, 0.1)',
                                    color: data.risk === 'Low' ? '#00e676' : '#ffea00',
                                    fontSize: '13px',
                                    fontWeight: 600,
                                    border: `1px solid ${data.risk === 'Low' ? 'rgba(0, 230, 118, 0.3)' : 'rgba(255, 234, 0, 0.3)'}`
                                }}>
                                    {data.risk} Risk
                                </div>
                            </div>

                            {/* AI Summary Card */}
                            <div style={{
                                background: 'linear-gradient(135deg, rgba(41, 98, 255, 0.1) 0%, rgba(21, 22, 33, 0.5) 100%)',
                                borderRadius: '16px',
                                padding: '20px',
                                marginBottom: '32px',
                                border: '1px solid rgba(41, 98, 255, 0.2)',
                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                            }}>
                                <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Sparkles size={16} /> AI Summary
                                </h3>
                                <p style={{ fontSize: '15px', lineHeight: '1.6', color: 'var(--color-text-main)' }}>
                                    {data.analysis.summary}
                                </p>
                            </div>

                            {/* Chart Section */}
                            <div style={{ marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: 'var(--color-text-main)' }}>Historical Performance</h3>
                                <YieldChart yieldData={data} />
                            </div>

                            {/* Metrics Grid */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                                <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginBottom: '4px' }}>TVL Trend</div>
                                    <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-main)' }}>Growing (+5% 7d)</div>
                                </div>
                                <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginBottom: '4px' }}>Impermanent Loss</div>
                                    <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text-main)' }}>Negligible</div>
                                </div>
                            </div>

                            {/* Risk Factors */}
                            <div>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: 'var(--color-text-main)' }}>Risk Analysis</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                        <div style={{ minWidth: '24px' }}><ShieldCheck size={20} color="var(--color-success)" /></div>
                                        <div>
                                            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-main)' }}>Audited Contracts</div>
                                            <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>Protocol has passed 2 major audits with no critical findings.</div>
                                        </div>
                                    </li>
                                    <li style={{ display: 'flex', gap: '12px' }}>
                                        <div style={{ minWidth: '24px' }}><AlertTriangle size={20} color="var(--color-warning)" /></div>
                                        <div>
                                            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-main)' }}>Market Volatility</div>
                                            <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>Yields are highly sensitive to ETH price fluctuations.</div>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
