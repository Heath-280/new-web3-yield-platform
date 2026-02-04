import { Bell, BarChart3 } from 'lucide-react';
import { WalletConnect } from './WalletConnect';

interface HeaderProps {
    isConnected: boolean;
    onConnect: (val: boolean) => void;
}

export function Header({ isConnected, onConnect }: HeaderProps) {
    return (
        <header style={{
            height: 'var(--header-height)',
            backgroundColor: 'rgba(21, 22, 33, 0.85)', // Dark Semi-transparent
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: 0 }}>

                {/* Logo Area */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        backgroundColor: 'rgba(0, 229, 255, 0.1)',
                        borderRadius: '8px',
                        padding: '6px',
                        border: '1px solid rgba(0, 229, 255, 0.2)'
                    }}>
                        <BarChart3 size={20} color="var(--color-primary)" />
                    </div>
                    <span style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-main)', letterSpacing: '-0.5px' }}>
                        Yield<span style={{ color: 'var(--color-primary)' }}>Intel</span>
                    </span>
                </div>

                {/* Navigation / Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button style={{
                        padding: '8px',
                        borderRadius: '50%',
                        color: 'var(--color-text-secondary)',
                        transition: 'all 0.2s',
                        position: 'relative'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-surface-hover)';
                            e.currentTarget.style.color = 'var(--color-text-main)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = 'var(--color-text-secondary)';
                        }}
                    >
                        <Bell size={20} />
                        {/* Notification Dot */}
                        <span style={{
                            position: 'absolute',
                            top: '6px',
                            right: '8px',
                            width: '8px',
                            height: '8px',
                            backgroundColor: 'var(--color-danger)',
                            borderRadius: '50%',
                            boxShadow: '0 0 5px var(--color-danger)'
                        }}></span>
                    </button>

                    <WalletConnect isConnected={isConnected} onConnect={onConnect} />
                </div>
            </div>
        </header>
    );
}
