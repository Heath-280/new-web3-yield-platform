import { useState } from 'react';
import { Wallet } from 'lucide-react';
import { toast } from 'sonner';

interface WalletConnectProps {
    onConnect: (connected: boolean) => void;
    isConnected: boolean;
}

export function WalletConnect({ onConnect, isConnected }: WalletConnectProps) {
    const [loading, setLoading] = useState(false);

    const handleConnect = () => {
        setLoading(true);
        // Simulate connection delay
        setTimeout(() => {
            setLoading(false);
            onConnect(true);
            toast.success('Wallet Connected', { description: '0x1234...5678' });
        }, 1000);
    };

    const handleDisconnect = () => {
        onConnect(false);
        toast.info('Wallet Disconnected');
    };

    if (isConnected) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {/* Mock Balance Display */}
                <div style={{ textAlign: 'right', fontSize: '12px', marginRight: '8px' }}>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>$12,450.00</div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>2.5 ETH</div>
                </div>

                <button
                    onClick={handleDisconnect}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#e6f4ea',
                        color: '#137333',
                        padding: '8px 16px',
                        borderRadius: '24px',
                        fontWeight: 500,
                        fontSize: '14px',
                        border: '1px solid transparent',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#fce8e6';
                        e.currentTarget.style.color = '#c5221f';
                        e.currentTarget.querySelector('.text-label')!.textContent = 'Disconnect';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#e6f4ea';
                        e.currentTarget.style.color = '#137333';
                        e.currentTarget.querySelector('.text-label')!.textContent = '0x12...5678';
                    }}
                >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'currentColor' }}></div>
                    <span className="text-label">0x12...5678</span>
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleConnect}
            disabled={loading}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '24px',
                fontWeight: 500,
                fontSize: '14px',
                opacity: loading ? 0.7 : 1,
                transition: 'background-color 0.2s',
                cursor: loading ? 'wait' : 'pointer'
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)')}
            onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--color-primary)')}
        >
            <Wallet size={16} />
            {loading ? 'Connecting...' : 'Connect Wallet'}
        </button>
    );
}
