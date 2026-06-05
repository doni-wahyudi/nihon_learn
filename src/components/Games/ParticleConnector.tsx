import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { particleChallenges, particleList } from '../../data/grammar';
import './ParticleConnector.css';

export const ParticleConnector: React.FC = () => {
  const { addXp, unlockAchievement, soundOn, setActiveMode, addCoins } = useGame();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedParticle, setSelectedParticle] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'powered' | 'overload'>('idle');
  const [gameComplete, setGameComplete] = useState(false);
  
  // Reactor Battery core (HP-like charges, max 3)
  const [batteryCharges, setBatteryCharges] = useState(3);

  const challenge = particleChallenges[currentIdx];

  // Laser Zap Synth sound using Web Audio API
  const playLocalSound = (type: 'correct' | 'wrong' | 'triumph') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'wrong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(250, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(90, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'triumph') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.frequency.setValueAtTime(523, ctx.currentTime);
        osc1.frequency.setValueAtTime(784, ctx.currentTime + 0.1);
        osc2.frequency.setValueAtTime(1046, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.45);
        osc2.stop(ctx.currentTime + 0.45);
      }
    } catch (e) {}
  };

  const handlePillClick = (particle: string) => {
    if (status === 'powered' || batteryCharges <= 0) return; // Locked on success/failure
    setSelectedParticle(particle);

    if (particle === challenge.correctAnswer) {
      playLocalSound('correct');
      setStatus('powered');
      addXp(15);
    } else {
      playLocalSound('wrong');
      setStatus('overload');
      setBatteryCharges(prev => prev - 1); // Decrement charge!
    }
  };

  const handleNextClick = () => {
    setSelectedParticle(null);
    setStatus('idle');

    if (currentIdx < particleChallenges.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setBatteryCharges(3); // Recharge battery for the next reactor!
    } else {
      playLocalSound('triumph');
      setGameComplete(true);
      unlockAchievement('perfect_particles');
      addCoins(25);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setSelectedParticle(null);
    setStatus('idle');
    setGameComplete(false);
    setBatteryCharges(3); // Reset charges
  };

  if (batteryCharges <= 0) {
    return (
      <div className="connector-container">
        <div className="card-premium connector-card" style={{ textAlign: 'center', alignItems: 'center', borderColor: 'var(--color-secondary)' }}>
          <span style={{ fontSize: '4rem' }}>⚠️</span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-secondary)', textShadow: 'var(--glow-pink)' }}>
            REAKTOR SHUTDOWN!
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '2rem' }}>
            Reaktor tata bahasa mengalami kelebihan beban dan dinonaktifkan secara otomatis setelah 3 kegagalan sirkuit berturut-turut! Pelajari panduan partikel di bawah lalu reboot sirkuit Anda.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-premium btn-danger" onClick={restartGame}>
              Reboot Reaktor ⚡ (Coba Lagi)
            </button>
            <button className="btn-premium btn-secondary" onClick={() => setActiveMode('home')}>
              Kembali ke Dashboard ⛩️
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div className="connector-container">
        <div className="card-premium connector-card" style={{ textAlign: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: '4rem' }}>🔋</span>
          <h2 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, var(--color-success), var(--color-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Sirkuit Energi Stabil!
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '2rem' }}>
            Luar biasa! Kamu berhasil menghubungkan seluruh partikel kalimat N5 dengan benar dan menyeimbangkan reaktor energi tata bahasamu!
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-premium btn-primary" onClick={() => setActiveMode('home')}>
              Kembali ke Dashboard
            </button>
            <button className="btn-premium btn-secondary" onClick={restartGame}>
              Main Lagi 🔄
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="connector-container">
      <div className="card-premium connector-card">
        {/* Progress indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <span className="badge-neon badge-cyan">Particle Connector Game</span>
          
          {/* Cyber Reactor Battery indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>CORE BATTERY:</span>
            <span style={{ letterSpacing: '0.2em' }}>
              {'⚡'.repeat(batteryCharges)}
              {'⚪'.repeat(3 - batteryCharges)}
            </span>
          </div>

          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Reaktor {currentIdx + 1} dari {particleChallenges.length}
          </span>
        </div>

        {/* Reactor display sentence */}
        <div className={`reactor-circuit ${status === 'powered' ? 'powered' : status === 'overload' ? 'overload' : ''}`}>
          <span className="sentence-node">{challenge.sentenceBefore}</span>
          <span className="particle-slot">
            {selectedParticle ? selectedParticle : '?'}
          </span>
          <span className="sentence-node">{challenge.sentenceAfter}</span>
        </div>

        {/* Particle Pills selectors */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 600 }}>
            PILIH KARTU PARTIKEL UNTUK MENYAMBUNG:
          </p>
          <div className="pills-container">
            {challenge.options.map((option, idx) => (
              <button
                key={idx}
                className="btn-particle-pill"
                onClick={() => handlePillClick(option)}
                disabled={status === 'powered'}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic feedback explanation panels */}
        {status === 'powered' && (
          <div className="explanation-panel">
            <h3 style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
              <span>✅ Sirkuit Terhubung! (+15 XP)</span>
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#ffffff', fontWeight: 600, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Arti: "{challenge.translation}"
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {challenge.explanation}
            </p>
            <button
              className="btn-premium btn-primary"
              style={{ alignSelf: 'flex-end', marginTop: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
              onClick={handleNextClick}
            >
              {currentIdx === particleChallenges.length - 1 ? 'Selesaikan Reaktor 🏆' : 'Reaktor Berikutnya ➔'}
            </button>
          </div>
        )}

        {status === 'overload' && (
          <div className="explanation-panel" style={{ borderColor: 'rgba(255, 0, 127, 0.2)' }}>
            <h3 style={{ color: 'var(--color-secondary)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
              ⚠️ Kelebihan Beban Sirkuit!
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Partikel "{selectedParticle}" tidak cocok untuk menghubungkan kalimat ini. Arus energi terputus! Sisa daya reaktor: <strong>{batteryCharges}x</strong>.
            </p>
            <button
              className="btn-premium btn-secondary"
              style={{ alignSelf: 'flex-end', marginTop: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
              onClick={() => {
                setSelectedParticle(null);
                setStatus('idle');
              }}
            >
              Uji Coba Ulang 🔄
            </button>
          </div>
        )}

        {/* Reference guide board */}
        <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#ffffff' }}>Buku Panduan Partikel Cepat</h3>
          <div className="particle-rules-board">
            {particleList.map((part, idx) => (
              <div key={idx} className="rule-card">
                <div className="rule-card-title">{part.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{part.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ParticleConnector;
