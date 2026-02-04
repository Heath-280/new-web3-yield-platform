export type RiskLevel = 'Low' | 'Medium' | 'High';
export type Chain = 'Ethereum' | 'Arbitrum' | 'Polygon' | 'Solana' | 'Optimism';

export interface YieldOpportunity {
    id: string;
    name: string;
    protocol: string;
    apy: number;
    tvl: number;
    risk: RiskLevel;
    chain: Chain;
    outlook: 'Stable' | 'Positive' | 'Negative';
    volatility: 'Low' | 'Medium' | 'High';
    tokenSymbol: string;
    // Analysis data (mocked)
    analysis: {
        summary: string;
        riskReason: string;
        description: string;
    }
}

export const mockYields: YieldOpportunity[] = [
    {
        id: '1',
        name: 'USDC Lending',
        protocol: 'Aave V3',
        apy: 12.4, // High for effect
        tvl: 450000000,
        risk: 'Low',
        chain: 'Ethereum',
        outlook: 'Stable',
        volatility: 'Low',
        tokenSymbol: 'USDC',
        analysis: {
            summary: "Yields are historically high due to increased borrowing demand.",
            riskReason: "Blue-chip protocol with deep liquidity. Smart contract risk is minimal.",
            description: "Aave is the leading decentralized lending protocol. This pool represents a stable yield opportunity with significant TVL backing."
        }
    },
    {
        id: '2',
        name: 'ETH-USDC LP',
        protocol: 'Uniswap V3',
        apy: 35.2,
        tvl: 120000000,
        risk: 'Medium',
        chain: 'Arbitrum',
        outlook: 'Positive',
        volatility: 'Medium',
        tokenSymbol: 'ETH',
        analysis: {
            summary: "Volume on Arbitrum is surging, driving up trading fees.",
            riskReason: "Impermanent loss risk is present during high volatility, but offset by high fees.",
            description: "Liquidity provision on Uniswap V3 allows for concentrated liquidity, maximizing fee revenue for active LPs."
        }
    },
    {
        id: '3',
        name: 'GMX Staking',
        protocol: 'GMX',
        apy: 18.5,
        tvl: 650000000,
        risk: 'Low',
        chain: 'Arbitrum',
        outlook: 'Stable',
        volatility: 'Low',
        tokenSymbol: 'GMX',
        analysis: {
            summary: "Consistent revenue sharing from platform trading fees.",
            riskReason: "Revenue is dependent on trader volume and PnL, but historically robust.",
            description: "Staking GMX earns 30% of platform fees in ETH/AVAX plus escrowed GMX rewards."
        }
    },
    {
        id: '4',
        name: 'SOL-USDC Raydium LP',
        protocol: 'Raydium',
        apy: 65.8,
        tvl: 25000000,
        risk: 'High',
        chain: 'Solana',
        outlook: 'Negative',
        volatility: 'High',
        tokenSymbol: 'SOL',
        analysis: {
            summary: "Incentivized rewards are boosting APY, but price action is volatile.",
            riskReason: "High impermanent loss risk and lower relative liquidity depth.",
            description: "Raydium is an AMM built on Solana. This pool offers high yields but comes with significant market exposure."
        }
    },
    {
        id: '5',
        name: 'Curve 3pool',
        protocol: 'Curve',
        apy: 4.2,
        tvl: 210000000,
        risk: 'Low',
        chain: 'Ethereum',
        outlook: 'Stable',
        volatility: 'Low',
        tokenSymbol: 'USDT',
        analysis: {
            summary: "Standard stablecoin yield, currently low due to market saturation.",
            riskReason: "Extremely low risk; peg stability is the primary concern.",
            description: "The classic 3pool (DAI-USDC-USDT) on Curve. The bedrock of DeFi yields."
        }
    }
];
