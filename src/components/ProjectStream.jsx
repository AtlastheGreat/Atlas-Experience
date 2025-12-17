import React from 'react';

const projects = [
    { id: '001', name: 'CYBER_DECK', type: 'HARDWARE' },
    { id: '002', name: 'VOID_RUNNER', type: 'GAME_DEV' },
    { id: '003', name: 'NET_SENTRY', type: 'SECURITY' },
    { id: '004', name: 'DATA_CORE', type: 'DATABASE' },
    { id: '005', name: 'GHOST_SHELL', type: 'AI_MODEL' },
    { id: '006', name: 'NEON_PULSE', type: 'AUDIO_VIS' },
];

const ProjectStream = () => {
    return (
        <div style={{ width: '100%', overflow: 'hidden', padding: '4rem 0', background: 'linear-gradient(90deg, #000 0%, transparent 10%, transparent 90%, #000 100%)', position: 'relative' }}>
            <div style={{
                display: 'flex',
                gap: '2rem',
                width: 'max-content',
                animation: 'scroll-left 20s linear infinite'
            }}>
                {/* Double the list for seamless loop */}
                {[...projects, ...projects, ...projects].map((p, i) => (
                    <div key={i} className="border-glow" style={{
                        minWidth: '300px',
                        height: '200px',
                        background: 'rgba(10,10,10,0.9)',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        cursor: 'crosshair',
                        transition: 'transform 0.3s ease'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                            <span style={{ fontFamily: 'monospace', color: '#555' }}>ID: {p.id}</span>
                            <span className="text-red" style={{ fontSize: '1.2rem' }}>●</span>
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '2px' }}>{p.name}</h3>
                        <div style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#888' }}>
                            TYPE: <span style={{ color: 'white' }}>{p.type}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                background: 'black', padding: '0.5rem 2rem', border: '1px solid red', borderTop: 'none',
                fontFamily: 'var(--font-display)', fontSize: '0.8rem', letterSpacing: '2px'
            }}>
                PROJECT_STREAM_FEED
            </div>
        </div>
    );
};

export default ProjectStream;
