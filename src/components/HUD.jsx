import React from 'react';

const HUD = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 100,
            padding: '2rem'
        }}>
            {/* Top Bar */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 0, 0, 0.3)',
                paddingBottom: '1rem'
            }}>
                <div className="text-red" style={{ fontFamily: 'var(--font-display)', letterSpacing: '2px' }}>
                    SYSTEM: <span style={{ color: 'white' }}>ONLINE</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                    <span>CPU: 45%</span>
                    <span>MEM: 12TB</span>
                    <span className="text-red">NET: SECURE</span>
                </div>
            </div>

            {/* Side Markers */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '2rem',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '30px'
            }}>
                {[...Array(5)].map((_, i) => (
                    <div key={i} style={{
                        width: '4px',
                        height: '4px',
                        background: 'var(--color-red)',
                        opacity: 0.5
                    }} />
                ))}
            </div>

            <div style={{
                position: 'absolute',
                top: '50%',
                right: '2rem',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '30px'
            }}>
                {[...Array(5)].map((_, i) => (
                    <div key={i} style={{
                        width: '4px',
                        height: '4px',
                        background: 'var(--color-red)',
                        opacity: 0.5
                    }} />
                ))}
            </div>

            {/* Bottom Information */}
            <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                fontFamily: 'monospace',
                fontSize: '0.7rem',
                opacity: 0.7
            }}>
                COORD: 45.22.91 // SECTOR 7
            </div>

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                right: '2rem',
                textAlign: 'right'
            }}>
                <div className="text-red" style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>ATLAS THE GREAT</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.5 }}>ARCHITECT_ID: 001</div>
            </div>
        </div>
    );
};

export default HUD;
