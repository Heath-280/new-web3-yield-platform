import { Filter, RotateCcw } from 'lucide-react';
import type { Chain } from '../data/mockYields';

interface ScreenerFilters {
    minApy: number;
    riskLevels: string[];
    chains: Chain[];
}

interface ScreenerPanelProps {
    filters: ScreenerFilters;
    onFilterChange: (filters: ScreenerFilters) => void;
}

const ALL_CHAINS: Chain[] = ['Ethereum', 'Arbitrum', 'Polygon', 'Solana', 'Optimism'];
const RISK_LEVELS = ['Low', 'Medium', 'High'];

export function ScreenerPanel({ filters, onFilterChange }: ScreenerPanelProps) {

    const updateFilter = (key: keyof ScreenerFilters, value: any) => {
        onFilterChange({ ...filters, [key]: value });
    };

    const toggleArrayItem = <T extends string>(current: T[], item: T): T[] => {
        return current.includes(item)
            ? current.filter(i => i !== item)
            : [...current, item];
    };

    const handleReset = () => {
        onFilterChange({
            minApy: 0,
            riskLevels: ['Low', 'Medium', 'High'],
            chains: ALL_CHAINS
        });
    };

    return (
        <div style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '32px',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-main)' }}>
                    <Filter size={18} color="var(--color-primary)" />
                    Yield Screener
                </h2>
                <button
                    onClick={handleReset}
                    style={{
                        fontSize: '12px',
                        color: 'var(--color-text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-main)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                    <RotateCcw size={12} /> Reset
                </button>
            </div>

            <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-start', flexWrap: 'wrap' }}>

                {/* APY Slider */}
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '16px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Minimum APY: <span style={{ color: 'var(--color-primary)', fontSize: '15px' }}>{filters.minApy}%</span>
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={filters.minApy}
                        onChange={(e) => updateFilter('minApy', parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '8px' }}>
                        <span>0%</span>
                        <span>50%+</span>
                    </div>
                </div>

                {/* Risk Checkboxes */}
                <div style={{ minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '16px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Risk Level
                    </label>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {RISK_LEVELS.map(level => (
                            <label key={level} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', color: 'var(--color-text-main)' }}>
                                <input
                                    type="checkbox"
                                    checked={filters.riskLevels.includes(level)}
                                    onChange={() => updateFilter('riskLevels', toggleArrayItem(filters.riskLevels, level))}
                                    style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }}
                                />
                                {level}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Chain Toggles */}
                <div style={{ minWidth: '300px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '16px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Chains
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {ALL_CHAINS.map(chain => (
                            <button
                                key={chain}
                                onClick={() => updateFilter('chains', toggleArrayItem(filters.chains, chain))}
                                style={{
                                    fontSize: '12px',
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    border: `1px solid ${filters.chains.includes(chain) ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.1)'}`,
                                    backgroundColor: filters.chains.includes(chain) ? 'rgba(0, 229, 255, 0.1)' : 'transparent',
                                    color: filters.chains.includes(chain) ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                    fontWeight: 500,
                                    transition: 'all 0.2s'
                                }}
                            >
                                {chain}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
