import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { hiraganaData } from '../../data/hiragana';
import type { KanaItem } from '../../data/hiragana';
import { katakanaData } from '../../data/katakana';
import './KanaRunner.css';

export const KanaRunner: React.FC = () => {
  const { addXp, unlockAchievement, soundOn, addCoins, timeFreezes, useTimeFreeze } = useGame();
  const [kanaType, setKanaType] = useState<'hiragana' | 'katakana' | 'mixed'>('hiragana');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentKana, setCurrentKana] = useState<KanaItem | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [feedback, setFeedback] = useState<{ clickedIndex: number; isCorrect: boolean } | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sound synthesizer using Web Audio API
  const playLocalSound = (type: 'correct' | 'wrong' | 'complete' | 'combobreak') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.setValueAtTime(900, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'wrong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'combobreak') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'square';
        osc.frequency.setValueAtTime(130, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'complete') {
        // Triumph fanfare!
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(523, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046, ctx.currentTime + 0.3); // C6
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      }
    } catch (e) {}
  };

  const getKanaList = () => {
    if (kanaType === 'hiragana') return hiraganaData;
    if (kanaType === 'katakana') return katakanaData;
    return [...hiraganaData, ...katakanaData];
  };

  const generateQuestion = () => {
    setFeedback(null);
    const pool = getKanaList();
    const randomIndex = Math.floor(Math.random() * pool.length);
    const correctItem = pool[randomIndex];
    setCurrentKana(correctItem);

    // Generate 3 wrong answers
    const wrongAnswers: string[] = [];
    while (wrongAnswers.length < 3) {
      const randIdx = Math.floor(Math.random() * pool.length);
      const item = pool[randIdx];
      if (item.romaji !== correctItem.romaji && !wrongAnswers.includes(item.romaji)) {
        wrongAnswers.push(item.romaji);
      }
    }

    // Merge and shuffle options
    const allOptions = [correctItem.romaji, ...wrongAnswers].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  };

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(25);
    setFeedback(null);
    // Timeout to bypass synchronous state batching
    setTimeout(() => {
      generateQuestion();
    }, 5);
  };

  // Timer Countdown loop
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      endGame();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, timeLeft]);

  const endGame = () => {
    setIsPlaying(false);
    playLocalSound('complete');
    
    // Reward XP based on final score
    const earnedXp = Math.floor(score * 3);
    if (earnedXp > 0) {
      addXp(earnedXp);
      unlockAchievement('kana_runner');
    }
  };

  const handleOptionClick = (selectedRomaji: string, optionIndex: number) => {
    if (feedback !== null || !currentKana) return;

    const isCorrect = selectedRomaji === currentKana.romaji;

    if (isCorrect) {
      playLocalSound('correct');
      addCoins(2 + Math.floor((combo + 1) / 3)); // Award coins on correct answers
      setScore((prev) => prev + 10 + combo * 2); // Score scales with combo!
      setCombo((prev) => {
        const nextCombo = prev + 1;
        if (nextCombo > maxCombo) setMaxCombo(nextCombo);
        return nextCombo;
      });
      setFeedback({ clickedIndex: optionIndex, isCorrect: true });
      
      // Load next question quickly after short delay
      setTimeout(() => {
        generateQuestion();
      }, 350);
    } else {
      if (combo > 2) {
        playLocalSound('combobreak');
      } else {
        playLocalSound('wrong');
      }
      setCombo(0);
      setFeedback({ clickedIndex: optionIndex, isCorrect: false });
      
      // Allow retry or load next question quickly
      setTimeout(() => {
        generateQuestion();
      }, 600);
    }
  };

  if (!isPlaying) {
    return (
      <div className="runner-container">
        <div className="card-premium runner-card" style={{ textAlign: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: '4rem' }}>⚡</span>
          <h2 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Kana Neon Runner
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '2rem' }}>
            Uji kecepatan ingatan Hiragana & Katakana Anda! Anda memiliki waktu <strong>25 detik</strong> untuk menjawab sebanyak mungkin huruf. Dapatkan bonus poin saat kombo jawaban berturut-turut!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '350px', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pilih Mode Karakter:</span>
            <div className="runner-toggles">
              <button 
                className={`btn-premium ${kanaType === 'hiragana' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, padding: '0.5rem 1rem' }}
                onClick={() => setKanaType('hiragana')}
              >
                Hiragana
              </button>
              <button 
                className={`btn-premium ${kanaType === 'katakana' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, padding: '0.5rem 1rem' }}
                onClick={() => setKanaType('katakana')}
              >
                Katakana
              </button>
              <button 
                className={`btn-premium ${kanaType === 'mixed' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, padding: '0.5rem 1rem' }}
                onClick={() => setKanaType('mixed')}
              >
                Campuran
              </button>
            </div>
          </div>

          <button className="btn-premium btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }} onClick={startGame}>
            MULAI PERMAINAN 🚀
          </button>

          {score > 0 && (
            <div style={{ marginTop: '2rem', width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <h3 style={{ color: 'var(--color-warning)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>HASIL PERTANDINGAN TERAKHIR</h3>
              <div style={{ display: 'flex', justifyContent: 'space-around', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <span>Skor: <strong style={{ color: '#ffffff' }}>{score}</strong></span>
                <span>Maks Kombo: <strong style={{ color: '#ffffff' }}>{maxCombo}</strong></span>
                <span>Hadiah XP: <strong style={{ color: 'var(--color-success)' }}>+{Math.floor(score * 3)} XP</strong></span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="runner-container">
      <div className="card-premium runner-card">
        {/* HUD Stats */}
        <div className="runner-header-stats">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="timer-glowing">
              <span>⏱️</span>
              <span>{timeLeft}s</span>
            </div>
            {timeFreezes > 0 && (
              <button 
                className="btn-premium btn-primary"
                style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', height: '28px', background: 'linear-gradient(90deg, var(--color-warning), var(--color-primary))', color: 'var(--bg-primary)' }}
                onClick={() => {
                  if (useTimeFreeze()) {
                    setTimeLeft(prev => prev + 10);
                  }
                }}
                title="Gunakan sand pasir pembeku waktu (+10s)"
              >
                ⌛ Freeze (+10s)
              </button>
            )}
          </div>

          <div className="score-hud">
            <span>SCORE: <strong>{score}</strong></span>
          </div>
        </div>

        {/* Display falling letter */}
        {currentKana && (
          <div className="kana-board-arena">
            {combo > 1 && (
              <div className="combo-floater">
                x{combo} COMBO 🔥
              </div>
            )}
            <span className="kana-board-char">{currentKana.char}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem', fontWeight: 600 }}>
              Kategori: {currentKana.type.toUpperCase()}
            </span>
          </div>
        )}

        {/* Options grid */}
        <div className="options-grid">
          {options.map((option, idx) => {
            let optionClass = '';
            if (feedback !== null) {
              if (option === currentKana?.romaji) {
                optionClass = 'correct-green';
              } else if (idx === feedback.clickedIndex && !feedback.isCorrect) {
                optionClass = 'wrong-red';
              }
            }

            return (
              <button
                key={idx}
                className={`btn-option-neon ${optionClass}`}
                disabled={feedback !== null}
                onClick={() => handleOptionClick(option, idx)}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default KanaRunner;
