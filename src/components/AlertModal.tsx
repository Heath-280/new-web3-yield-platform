import { useState } from 'react';
import { Bell, X, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface AlertModalProps {
    isOpen: boolean;
    onClose: () => void;
    yieldName: string;
}

export function AlertModal({ isOpen, onClose, yieldName }: AlertModalProps) {
    const [minApy, setMinApy] = useState<string>('');
    const [maxApy, setMaxApy] = useState<string>('');
    const [riskAlert, setRiskAlert] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onClose();
        toast.success('Alert Set Successfully', {
            description: `We'll notify you if ${yieldName} moves outside your APY range.`,
            duration: 4000,
        });

        // Simulate an alert triggering after 5 seconds
        setTimeout(() => {
            toast('Price Movement Alert', {
                description: `${yieldName} APY has spiked to 14.5%!`,
                duration: 5000,
                icon: <AlertTriangle color="var(--color-warning)" size={18} />
            });
        }, 5000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 200,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        backgroundColor: '#151621',
                        borderRadius: '16px',
                        width: '400px',
                        maxWidth: '90%',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                        border: '1px solid var(--color-border)',
                        overflow: 'hidden'
                    }}
                >
                    <div style={{ padding: '24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-main)' }}>
                            <Bell size={20} color="var(--color-primary)" />
                            Set Yield Alert
                        </h2>
                        <button onClick={onClose} style={{ color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
                                APY Thresholds (%)
                            </label>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={minApy}
                                    onChange={(e) => setMinApy(e.target.value)}
                                    style={{
                                        flex: 1,
                                        padding: '10px 12px',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid var(--color-border)',
                                        color: 'var(--color-text-main)',
                                        outline: 'none',
                                        fontSize: '14px'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                                />
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={maxApy}
                                    onChange={(e) => setMaxApy(e.target.value)}
                                    style={{
                                        flex: 1,
                                        padding: '10px 12px',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid var(--color-border)',
                                        color: 'var(--color-text-main)',
                                        outline: 'none',
                                        fontSize: '14px'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                                <div
                                    style={{
                                        width: '40px',
                                        height: '22px',
                                        backgroundColor: riskAlert ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '11px',
                                        position: 'relative',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onClick={() => setRiskAlert(!riskAlert)}
                                >
                                    <div style={{
                                        width: '18px',
                                        height: '18px',
                                        backgroundColor: 'white',
                                        borderRadius: '50%',
                                        position: 'absolute',
                                        top: '2px',
                                        left: riskAlert ? '20px' : '2px',
                                        transition: 'left 0.2s'
                                    }}></div>
                                </div>
                                <span style={{ fontSize: '14px', color: 'var(--color-text-main)' }}>Notify on Risk Level Change</span>
                            </label>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                            <button
                                type="button"
                                onClick={onClose}
                                style={{
                                    padding: '10px 16px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    color: 'var(--color-text-secondary)',
                                    backgroundColor: 'transparent',
                                    border: '1px solid var(--color-border)'
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    color: '#000',
                                    backgroundColor: 'var(--color-primary)',
                                    boxShadow: '0 0 15px rgba(0, 229, 255, 0.4)'
                                }}
                            >
                                Save Alert
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
