import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';

export function AuthLayout({ children, title, subtitle }: { children: React.ReactNode, title: string, subtitle: string }) {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: 'radial-gradient(circle at 50% -20%, #1a1c29 0%, #0b0c15 100%)'
        }}>
            {/* Background Decor */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                width: '500px',
                height: '500px',
                background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1) 0%, rgba(41, 98, 255, 0.1) 100%)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.6,
                zIndex: 0
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                right: '-10%',
                width: '500px',
                height: '500px',
                background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.05) 0%, rgba(0, 229, 255, 0.05) 100%)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.5,
                zIndex: 0
            }} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{
                    width: '100%',
                    maxWidth: '440px',
                    padding: '40px',
                    backgroundColor: 'rgba(21, 22, 33, 0.7)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '24px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    zIndex: 1
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        display: 'inline-flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: '10px',
                        backgroundColor: 'rgba(0, 229, 255, 0.1)',
                        borderRadius: '12px',
                        marginBottom: '16px',
                        boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)',
                        border: '1px solid rgba(0, 229, 255, 0.2)'
                    }}>
                        <BarChart3 size={28} color="var(--color-primary)" />
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px', color: 'var(--color-text-main)' }}>
                        {title}
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px' }}>
                        {subtitle}
                    </p>
                </div>

                {children}

            </motion.div>
        </div>
    );
}
