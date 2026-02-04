import { mockYields } from '../data/mockYields';
import type { YieldOpportunity as YieldType } from '../data/mockYields';

// Recommendation Logic
const getRecommendations = (type: 'Conservative' | 'Balanced' | 'HighYield') => {
    return mockYields.filter(item => {
        if (type === 'Conservative') return item.risk === 'Low';
        if (type === 'HighYield') return item.apy > 15 || item.risk === 'High';
        return item.risk === 'Medium' || (item.risk === 'Low' && item.apy > 5);
    }).slice(0, 3);
};

interface CardProps {
    item: YieldType;
    onSelect: (item: YieldType) => void;
}

const RecommendationCard = ({ item, onSelect }: CardProps) => (
    <div
        onClick={() => onSelect(item)}
        className="rec-card"
        style={{
            minWidth: '240px',
            backgroundColor: '#151621',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            padding: '20px',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            marginRight: '16px',
            position: 'relative',
            overflow: 'hidden'
        }}
    >
        {/* Glow Element */}
        <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100px',
            height: '100px',
            backgroundColor: 'var(--color-primary)',
            filter: 'blur(60px)',
            opacity: 0.15,
            pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--color-text-main)' }}>{item.name}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{item.protocol}</div>
        </div>

        <div style={{ marginBottom: '16px', fontSize: '24px', fontWeight: 700, color: 'var(--color-success)', position: 'relative', zIndex: 1 }}>
            {item.apy}% <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-tertiary)' }}>APY</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', position: 'relative', zIndex: 1 }}>
            <span style={{
                fontSize: '11px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '4px 10px',
                borderRadius: '12px',
                color: 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)'
            }}>
                {item.chain}
            </span>
            <span style={{
                fontSize: '11px',
                backgroundColor: item.risk === 'Low' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 234, 0, 0.1)',
                padding: '4px 10px',
                borderRadius: '12px',
                color: item.risk === 'Low' ? '#00e676' : '#ffea00',
                border: `1px solid ${item.risk === 'Low' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 234, 0, 0.2)'}`
            }}>
                {item.risk} Risk
            </span>
        </div>
        <style>{`
            .rec-card:hover {
                transform: translateY(-4px);
                box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
                border-color: var(--color-primary);
            }
        `}</style>
    </div>
);

export function Recommendations({ onSelect }: { onSelect: (item: YieldType) => void }) {
    return (
        <div style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-main)' }}>
                <SparklesIcon /> Best for Your Portfolio
            </h2>

            <div style={{ display: 'flex', overflowX: 'auto', paddingBottom: '16px', scrollbarWidth: 'none' }}>
                {getRecommendations('Conservative').map(item => (
                    <RecommendationCard key={item.id} item={item} onSelect={onSelect} />
                ))}
                {getRecommendations('HighYield').map(item => (
                    <RecommendationCard key={item.id} item={item} onSelect={onSelect} />
                ))}
            </div>
        </div>
    );
}

const SparklesIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
)
