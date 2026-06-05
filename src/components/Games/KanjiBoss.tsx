import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { kanjiBossData } from '../../data/kanji';
import type { KanjiItem } from '../../data/kanji';
import './KanjiBoss.css';

export const KanjiBoss: React.FC = () => {
  const { addXp, unlockAchievement, soundOn, setActiveMode, addCoins, potions, usePotion } = useGame();
  
  const [bossIndex, setBossIndex] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(100);
  
  const [bossShake, setBossShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  
  const [combatStatus, setCombatStatus] = useState<'fighting' | 'victory' | 'defeat'>('fighting');
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  
  // Local state for active Kanji puzzle shield (randomized each turn!)
  const [activeChallenge, setActiveChallenge] = useState<KanjiItem>(kanjiBossData[0]);

  const boss = kanjiBossData[bossIndex];

  // Sounds wrapper
  const playLocalSound = (type: 'slash' | 'rumble' | 'victory' | 'defeat') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'slash') {
        const bufferSize = ctx.sampleRate * 0.2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'peaking';
        filter.frequency.setValueAtTime(2000, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        noise.stop(ctx.currentTime + 0.2);
      } else if (type === 'rumble') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(100, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(30, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'victory') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(784, ctx.currentTime + 0.16);
        osc.frequency.setValueAtTime(1046, ctx.currentTime + 0.24);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.65);
        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      } else if (type === 'defeat') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, ctx.currentTime);
        osc.frequency.setValueAtTime(90, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch (e) {}
  };

  const generateChallenge = () => {
    // Select a random challenge from the full Kanji dataset
    const randomIndex = Math.floor(Math.random() * kanjiBossData.length);
    setActiveChallenge(kanjiBossData[randomIndex]);
  };

  useEffect(() => {
    if (boss) {
      setBossHp(boss.bossHp);
      setPlayerHp(100);
      setCombatStatus('fighting');
      setSelectedOptionIdx(null);
      setAnswered(false);
      generateChallenge(); // Select first random Kanji shield
    }
  }, [bossIndex]);

  const handleSpellClick = (selectedText: string, optionIndex: number) => {
    if (answered || combatStatus !== 'fighting') return;
    
    setSelectedOptionIdx(optionIndex);
    setAnswered(true);

    const isCorrect = selectedText === activeChallenge.correctAnswer;

    if (isCorrect) {
      playLocalSound('slash');
      setBossShake(true);
      setTimeout(() => setBossShake(false), 300);

      const nextBossHp = Math.max(bossHp - 35, 0);
      setBossHp(nextBossHp);

      if (nextBossHp <= 0) {
        setTimeout(() => {
          playLocalSound('victory');
          setCombatStatus('victory');
          addXp(60);
          unlockAchievement('boss_slayer');
          addCoins(100); // Defeat bonus
        }, 400);
      } else {
        // Reset and rotate to a new random Kanji shield after short delay
        setTimeout(() => {
          setAnswered(false);
          setSelectedOptionIdx(null);
          generateChallenge(); // Rotate challenge!
        }, 1000);
      }
    } else {
      playLocalSound('rumble');
      setPlayerShake(true);
      setTimeout(() => setPlayerShake(false), 300);

      const nextPlayerHp = Math.max(playerHp - 25, 0);
      setPlayerHp(nextPlayerHp);

      if (nextPlayerHp <= 0) {
        setTimeout(() => {
          playLocalSound('defeat');
          setCombatStatus('defeat');
        }, 400);
      } else {
        // Reset and rotate to a new random Kanji shield even on mistake!
        setTimeout(() => {
          setAnswered(false);
          setSelectedOptionIdx(null);
          generateChallenge(); // Rotate challenge!
        }, 1000);
      }
    }
  };

  const handleNextBoss = () => {
    if (bossIndex < kanjiBossData.length - 1) {
      setBossIndex(bossIndex + 1);
    } else {
      setBossIndex(0);
    }
  };

  const handleRevive = () => {
    setPlayerHp(100);
    setBossHp(boss.bossHp);
    setCombatStatus('fighting');
    setAnswered(false);
    setSelectedOptionIdx(null);
    generateChallenge();
  };

  if (combatStatus === 'victory') {
    return (
      <div className="boss-container">
        <div className="card-premium boss-card" style={{ textAlign: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: '4.5rem' }}>⚔️</span>
          <h2 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, var(--color-warning), var(--color-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            MUSUH DIKALAHKAN!
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '2.5rem' }}>
            Kerja luar biasa! Kamu berhasil menaklukkan <strong>{boss.bossName}</strong> dengan menghancurkan seluruh pelindung Kanjinya! XP bonus sebesar 60 dan +100 NY koin telah ditambahkan!
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-premium btn-primary" onClick={handleNextBoss}>
              Hadapi Bos Berikutnya ➔
            </button>
            <button className="btn-premium btn-secondary" onClick={() => setActiveMode('home')}>
              Kembali ke Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (combatStatus === 'defeat') {
    return (
      <div className="boss-container">
        <div className="card-premium boss-card" style={{ textAlign: 'center', alignItems: 'center', borderColor: 'var(--color-secondary)' }}>
          <span style={{ fontSize: '4.5rem' }}>💀</span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-secondary)', textShadow: 'var(--glow-pink)' }}>
            KAMU TELAH GUGUR
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '2.5rem' }}>
            Energi HP kamu habis tertebas oleh serangan balik dari <strong>{boss.bossName}</strong>. Pulihkan tenagamu untuk mencoba lagi!
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-premium btn-danger" onClick={handleRevive}>
              Gunakan Potion Pemulih (Coba Lagi) 🧪
            </button>
            <button className="btn-premium btn-secondary" onClick={() => setActiveMode('home')}>
              Kabur ke Dashboard 🏃
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="boss-container">
      <div className="card-premium boss-card">
        {/* Arena Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <span className="badge-neon badge-pink">BOSS BATTLE ARENA</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Tingkat N5 Kanji {bossIndex + 1} dari {kanjiBossData.length}
          </span>
        </div>

        <div className="battle-arena">
          {/* Boss Section */}
          <div className={`boss-hud ${bossShake ? 'hit-shake' : ''}`}>
            <div className="boss-name">{boss.bossName}</div>
            <div className="hp-bar-outer">
              <div 
                className="hp-bar-inner-boss" 
                style={{ width: `${(bossHp / boss.bossHp) * 100}%` }}
              />
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
              <span>ELEMENT: ANCIENT KANJI</span>
              <span>HP: {bossHp} / {boss.bossHp}</span>
            </div>
          </div>

          {/* Giant Shield Kanji Display (DYNAMICS TURN BY TURN!) */}
          <div className="kanji-combat-shield">
            <span className="kanji-boss-char">{activeChallenge.char}</span>
            <span style={{ fontSize: '1rem', color: '#ffffff', fontWeight: 600 }}>
              {activeChallenge.question}
            </span>
          </div>

          {/* Player Section */}
          <div className={`player-hud ${playerShake ? 'hit-shake' : ''}`}>
            <div className="player-name-hud">
              <span>PENJELAJAH SAMURAI</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {potions > 0 && playerHp < 100 && (
                  <button 
                    className="btn-premium btn-primary"
                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem', height: '24px', background: 'linear-gradient(90deg, var(--color-success), var(--color-primary))', color: 'var(--bg-primary)' }}
                    onClick={() => {
                      if (usePotion()) {
                        setPlayerHp(prev => Math.min(prev + 50, 100));
                      }
                    }}
                    title="Gunakan HP Potion (+50 HP)"
                  >
                    🧪 Gunakan Potion (+50 HP)
                  </button>
                )}
                <span>HP: {playerHp} / 100</span>
              </div>
            </div>
            <div className="hp-bar-outer">
              <div 
                className="hp-bar-inner-player" 
                style={{ width: `${playerHp}%` }}
              />
            </div>
          </div>

          {/* Combat Spells (Options grid) */}
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>
              RUMUSKAN MANTRA SERANGAN (PILIH JAWABAN):
            </p>
            <div className="combat-options-grid">
              {activeChallenge.options.map((option, idx) => {
                let spellClass = '';
                if (answered) {
                  if (option === activeChallenge.correctAnswer) {
                    spellClass = 'spell-correct';
                  } else if (idx === selectedOptionIdx) {
                    spellClass = 'spell-wrong';
                  }
                }

                return (
                  <button
                    key={idx}
                    className={`btn-combat-spell ${spellClass}`}
                    disabled={answered}
                    onClick={() => handleSpellClick(option, idx)}
                  >
                    <span>{option}</span>
                    <span className="spell-name-tag">SPELL {idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default KanjiBoss;
