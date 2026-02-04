import { useState, useMemo } from 'react'
import { Header } from '../components/Header'
import { YieldTable } from '../components/YieldTable'
import { AnalysisPanel } from '../components/AnalysisPanel'
import { AlertModal } from '../components/AlertModal'
import { Recommendations } from '../components/Recommendations'
import { ScreenerPanel } from '../components/ScreenerPanel'
import { mockYields } from '../data/mockYields'
import type { YieldOpportunity, Chain } from '../data/mockYields'

export function Dashboard() {
    const [selectedYield, setSelectedYield] = useState<YieldOpportunity | null>(null);
    const [alertYield, setAlertYield] = useState<YieldOpportunity | null>(null);
    const [isWalletConnected, setIsWalletConnected] = useState(false);

    // Screener State
    const [filters, setFilters] = useState({
        minApy: 0,
        riskLevels: ['Low', 'Medium', 'High'],
        chains: ['Ethereum', 'Arbitrum', 'Polygon', 'Solana', 'Optimism'] as Chain[]
    });

    // Filter Logic
    const filteredYields = useMemo(() => {
        return mockYields.filter(item => {
            if (item.apy < filters.minApy) return false;
            if (!filters.riskLevels.includes(item.risk)) return false;
            if (!filters.chains.includes(item.chain)) return false;
            return true;
        });
    }, [filters]);

    return (
        <>
            <Header isConnected={isWalletConnected} onConnect={setIsWalletConnected} />
            <main className="container" style={{ paddingTop: '24px', paddingBottom: '48px' }}>

                {isWalletConnected && (
                    <Recommendations onSelect={(item) => setSelectedYield(item)} />
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 500, color: 'var(--color-text-main)', margin: 0 }}>
                        {isWalletConnected ? 'All Opportunities' : 'Market Yields'}
                    </h1>
                </div>

                <ScreenerPanel filters={filters} onFilterChange={setFilters} />

                <YieldTable
                    data={filteredYields}
                    onSelect={(item) => setSelectedYield(item)}
                    onSetAlert={(item) => setAlertYield(item)}
                />

                {filteredYields.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '48px', color: 'var(--color-text-secondary)' }}>
                        No yields match your filters. Try adjusting the screener.
                    </div>
                )}
            </main>

            {/* Analysis Panel */}
            <AnalysisPanel
                isOpen={!!selectedYield}
                onClose={() => setSelectedYield(null)}
                data={selectedYield}
            />

            {/* Alert Modal */}
            <AlertModal
                isOpen={!!alertYield}
                onClose={() => setAlertYield(null)}
                yieldName={alertYield?.name || ''}
            />
        </>
    )
}
