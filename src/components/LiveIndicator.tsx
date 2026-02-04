export function LiveIndicator() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="live-dot"></span>
            <span style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--color-success)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
            }}>
                Live Data
            </span>
            <style>{`
        .live-dot {
            width: 8px;
            height: 8px;
            background-color: var(--color-success);
            borderRadius: 50%;
            display: inline-block;
            box-shadow: 0 0 0 0 rgba(24, 128, 56, 0.7);
            animation: livePulse 2s infinite;
        }
        @keyframes livePulse {
            0% {
                transform: scale(0.95);
                box-shadow: 0 0 0 0 rgba(24, 128, 56, 0.7);
            }
            70% {
                transform: scale(1);
                box-shadow: 0 0 0 6px rgba(24, 128, 56, 0);
            }
            100% {
                transform: scale(0.95);
                box-shadow: 0 0 0 0 rgba(24, 128, 56, 0);
            }
        }
      `}</style>
        </div>
    );
}
