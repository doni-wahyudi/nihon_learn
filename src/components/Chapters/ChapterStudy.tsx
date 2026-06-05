import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { chaptersData } from '../../data/chaptersData';
import type { Chapter } from '../../data/chaptersData';
import './ChapterStudy.css';

export const ChapterStudy: React.FC = () => {
  const { completedChapters, completeChapter, soundOn } = useGame();
  
  // Navigation states
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  // Audio synthetics
  const playLocalSound = (type: 'click' | 'sweep') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(500, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'sweep') {
        // High ticking clean sweep sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(700, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      }
    } catch (e) {}
  };

  const handleChapterSelect = (chapter: Chapter) => {
    playLocalSound('sweep');
    setActiveChapter(chapter);
    setActiveSlideIdx(0);
  };

  const handleNextSlide = () => {
    if (!activeChapter) return;
    playLocalSound('click');
    if (activeSlideIdx < activeChapter.slides.length - 1) {
      setActiveSlideIdx(prev => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    playLocalSound('click');
    if (activeSlideIdx > 0) {
      setActiveSlideIdx(prev => prev - 1);
    }
  };

  const handleFinishChapter = () => {
    if (!activeChapter) return;
    // Dispatches XP & NY coins reward and records completed state
    completeChapter(activeChapter.id);
    setActiveChapter(null);
  };

  const handleExitDeck = () => {
    playLocalSound('click');
    setActiveChapter(null);
  };

  // 1. Render active slide study deck
  if (activeChapter) {
    const slide = activeChapter.slides[activeSlideIdx];
    const isFirstSlide = activeSlideIdx === 0;
    const isLastSlide = activeSlideIdx === activeChapter.slides.length - 1;

    return (
      <div className="chapters-container">
        <div className="card-premium study-deck-card">
          {/* Header indicator */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
            <span className="badge-neon badge-cyan">{activeChapter.badge}: {activeChapter.title}</span>
            <button 
              className="btn-premium btn-secondary" 
              style={{ padding: '0.35rem 0.85rem', fontSize: '0.75rem' }}
              onClick={handleExitDeck}
            >
              Keluar Teori 🚪
            </button>
          </div>

          {/* Slide beads progress meters */}
          <div className="slide-progress-beads">
            {activeChapter.slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`progress-bead ${idx === activeSlideIdx ? 'active' : idx < activeSlideIdx ? 'completed' : ''}`}
              />
            ))}
          </div>

          {/* Active slide display area */}
          <div className="slide-display-board">
            <h2 className="slide-title">{slide.title}</h2>
            <p className="slide-body">{slide.content}</p>

            {/* Render Japanese sentence helper if present */}
            {slide.japaneseText && (
              <div className="slide-japanese-callout">
                <div className="callout-japanese">{slide.japaneseText}</div>
                {slide.romajiText && <div className="callout-romaji">{slide.romajiText}</div>}
              </div>
            )}
          </div>

          {/* Slider action footer */}
          <div className="study-deck-footer">
            <button
              className="btn-premium btn-secondary"
              onClick={handlePrevSlide}
              disabled={isFirstSlide}
              style={{ opacity: isFirstSlide ? 0.3 : 1 }}
            >
              ← Mundur
            </button>

            {!isLastSlide ? (
              <button
                className="btn-premium btn-primary"
                onClick={handleNextSlide}
              >
                Maju Terus →
              </button>
            ) : (
              <button
                className="btn-premium btn-primary"
                onClick={handleFinishChapter}
                style={{ background: 'linear-gradient(90deg, var(--color-success), var(--color-primary))', color: 'var(--bg-primary)', boxShadow: 'var(--glow-green)' }}
              >
                Selesaikan Bab 📚 (+40 XP & +30 NY)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. Render Chapters Select Grid Menu
  return (
    <div className="chapters-container">
      <header style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '0.5rem' }}>
        <h1 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, #ffffff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Pusat Teori Bab Belajar
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Kuasai materi tata bahasa, kosa kata, aksara, dan angka Jepang tingkat N5 secara bertahap di sini untuk bekal bertualang!
        </p>
      </header>

      <div className="chapters-grid">
        {chaptersData.map((chap) => {
          const isCompleted = completedChapters.includes(chap.id);

          return (
            <div 
              key={chap.id}
              className={`card-premium chapter-select-card ${isCompleted ? 'active' : ''}`}
              onClick={() => handleChapterSelect(chap)}
            >
              <div>
                <div className="chapter-card-header">
                  <span className="badge-neon badge-cyan">{chap.badge}</span>
                  {isCompleted && <span className="badge-neon badge-gold">✓ SELESAI</span>}
                </div>
                <h3 className="chapter-card-title">{chap.title}</h3>
                <p className="chapter-card-desc">{chap.description}</p>
              </div>
              
              <div className="mode-card-footer" style={{ marginTop: '1rem' }}>
                <span>{isCompleted ? 'Baca Ulang Materi' : 'Mulai Membaca'}</span>
                <span>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ChapterStudy;
