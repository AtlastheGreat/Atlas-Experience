import React, { useEffect, useState, useRef } from 'react';
import Background from './components/Background';
import HUD from './components/HUD';
import DecodeText from './components/DecodeText';
import NeuralLink from './components/NeuralLink';
import ProjectStream from './components/ProjectStream';
import TerminalFooter from './components/TerminalFooter';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [booting, setBooting] = useState(false);
  const [booted, setBooted] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    // Force scroll to top on refresh/load
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInitialize = () => {
    setBooting(true);
    setTimeout(() => {
      setBooted(true);
      setBooting(false);
      // Scroll to content
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 2500); // 2.5s boot sequence
  };

  return (
    <div className="app-container">
      <Background />
      {/* HUD only visible after boot or if user scrolls significantly */}
      <HUD />
      <div className="scanline" />

      {/* Boot Sequence Overlay */}
      {booting && (
        <div className="boot-overlay">
          <div style={{ width: '300px', height: '2px', background: '#333', position: 'relative', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, height: '100%', background: 'red',
              animation: 'boot-line 2.5s ease-in-out forwards'
            }} />
          </div>
          <div style={{
            color: 'red', fontFamily: 'monospace', marginTop: '1rem',
            animation: 'boot-text 0.5s ease-out forwards',
            opacity: 0
          }}>
            SYSTEM_INITIALIZATION_SEQUENCE_START...
          </div>
          <div style={{
            color: 'red', fontFamily: 'monospace', marginTop: '0.5rem',
            animation: 'boot-text 0.5s ease-out 0.5s forwards',
            opacity: 0
          }}>
            LOADING_CORE_MODULES...
          </div>
          <div style={{
            color: 'white', fontFamily: 'monospace', marginTop: '0.5rem',
            animation: 'boot-text 0.5s ease-out 1.5s forwards',
            opacity: 0
          }}>
            WELCOME_USER.
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 1,
        padding: '0 1rem'
      }}>
        <h1 className="text-huge" style={{
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          fontFamily: 'var(--font-display)',
          color: 'transparent',
          WebkitTextStroke: '2px var(--color-red)',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          position: 'relative',
          textAlign: 'center'
        }}>
          <span style={{
            position: 'absolute',
            top: 0,
            left: '2px',
            color: 'var(--color-red)',
            opacity: 0.7,
            clipPath: 'inset(0 0 50% 0)',
            animation: 'flicker 2s infinite'
          }}>ATLAS</span>
          ATLAS
        </h1>
        <h2 style={{
          fontSize: 'clamp(1rem, 3vw, 2rem)',
          letterSpacing: 'clamp(2px, 2vw, 10px)',
          color: 'var(--color-white)',
          margin: 0,
          textAlign: 'center'
        }}>
          <DecodeText text="EXPERIENCE" />
        </h2>

        {!booted && (
          <button
            onClick={handleInitialize}
            style={{
              marginTop: '4rem',
              border: '1px solid var(--color-red)',
              padding: '1rem 3rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: 'rgba(255, 0, 0, 0.1)',
              color: 'var(--color-silver)',
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}
            className="hover-box"
          >
            <DecodeText text="INITIALIZE" />
          </button>
        )}
      </section>

      {/* Main Content (Hidden until scroll/boot) */}
      <div ref={contentRef}>
        {/* Neural Link Section */}
        <section style={{ padding: '0', position: 'relative', zIndex: 2 }}>
          <NeuralLink />
        </section>

        {/* Feature Grid */}
        <section className="grid-container" style={{
          minHeight: '100vh',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          padding: '10rem 2rem',
          maxWidth: '1400px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          {[
            { title: "HYPER SPEED", desc: "Optimized for zero latency interactions." },
            { title: "NEURAL NET", desc: "AI-driven design adaptation systems." },
            { title: "VOID STORAGE", desc: "Infinite scalability in the cloud." }
          ].map((item, index) => (
            <div key={index}
              className="border-glow"
              style={{
                background: 'rgba(0,0,0,0.8)',
                padding: '3rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transform: `translateY(${scrollY * 0.05 * (index + 1)}px)`,
                transition: 'transform 0.1s ease-out',
                backdropFilter: 'blur(5px)'
              }}
            >
              <h3 style={{
                color: 'var(--color-red)',
                fontSize: '2rem',
                fontFamily: 'var(--font-display)',
                marginBottom: '1rem',
                textTransform: 'uppercase'
              }}>
                {item.title}
              </h3>
              <p style={{ lineHeight: 1.6, fontSize: '1.2rem' }}>{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Project Stream */}
        <section style={{ padding: '0' }}>
          <ProjectStream />
        </section>

        {/* Big Text Marquee Section */}
        <section style={{
          padding: '10rem 0',
          overflow: 'hidden',
          background: 'var(--color-red)',
          color: 'var(--color-black)',
          transform: 'skewY(-5deg)',
          marginBottom: '5rem'
        }}>
          <div style={{
            whiteSpace: 'nowrap',
            fontSize: 'clamp(4rem, 15vw, 10rem)',
            fontFamily: 'var(--font-display)',
            fontWeight: '900',
            animation: 'marquee 20s linear infinite'
          }}>
            DESIGN / DEVELOP / DEPLOY / DESTROY / DESIGN / DEVELOP / DEPLOY / DESTROY /
          </div>
        </section>

        {/* Terminal & Footer */}
        <footer style={{
          paddingBottom: '5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          background: 'linear-gradient(to top, var(--color-black), transparent)',
          position: 'relative',
          zIndex: 1
        }}>
          <TerminalFooter />

          <div style={{
            width: '200px',
            height: '200px',
            border: '1px dashed var(--color-red)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'spin 10s linear infinite',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '180px',
              height: '180px',
              border: '1px solid var(--color-red)',
              borderRadius: '50%',
              animation: 'pulse-red 2s infinite'
            }} />
          </div>
          <p style={{ fontSize: '1.5rem', letterSpacing: '5px' }}>DONE BY</p>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontFamily: 'var(--font-display)',
            color: 'var(--color-white)',
            textShadow: '0 0 20px var(--color-red)',
            textAlign: 'center'
          }}>
            ATLAS THE GREAT
          </h1>
        </footer>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .hover-box:hover {
          background: var(--color-red) !important;
          color: black !important;
          box-shadow: 0 0 30px var(--color-red);
        }
      `}</style>
    </div>
  );
}

export default App;
