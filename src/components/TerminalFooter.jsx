import React, { useState, useRef, useEffect } from 'react';

const TerminalFooter = () => {
    const [history, setHistory] = useState(['WELCOME TO ATLAS_CORE TERMINAL.', 'TYPE "HELP" FOR COMMANDS.']);
    const [input, setInput] = useState('');
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toUpperCase();
            let response = '';

            switch (cmd) {
                case 'HELP':
                    response = 'AVAILABLE COMMANDS: HELP, CONTACT, STATUS, CLEAR, ATLAS';
                    break;
                case 'CONTACT':
                    response = 'EMAIL: ATLAS@VOID.NET // ENCRYPTED_CHANNEL_OPEN';
                    break;
                case 'STATUS':
                    response = 'SYSTEM: ONLINE // INTEGRITY: 100% // THREAT_LEVEL: ZERO';
                    break;
                case 'ATLAS':
                    response = 'THE ARCHITECT. THE CREATOR. THE VOID WALKER.';
                    break;
                case 'CLEAR':
                    setHistory([]);
                    setInput('');
                    return;
                default:
                    response = `UNKNOWN COMMAND: "${cmd}"`;
            }

            setHistory(prev => [...prev, `> ${input}`, response]);
            setInput('');
        }
    };

    return (
        <div style={{
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto 4rem auto',
            border: '1px solid #333',
            background: 'rgba(0,0,0,0.9)',
            fontFamily: 'monospace',
            padding: '1rem',
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 0 20px rgba(0,0,0,0.5)'
        }}>
            <div style={{ borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#555', display: 'flex', justifyContent: 'space-between' }}>
                <span>TERMINAL_ACCESS</span>
                <span>USER: GUEST</span>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {history.map((line, i) => (
                    <div key={i} style={{ color: line.startsWith('>') ? '#fff' : 'var(--color-red)' }}>
                        {line}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className="text-red">{'>'}</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        fontFamily: 'monospace',
                        fontSize: '1rem',
                        flex: 1,
                        outline: 'none'
                    }}
                    autoFocus
                    spellCheck="false"
                />
            </div>
        </div>
    );
};

export default TerminalFooter;
