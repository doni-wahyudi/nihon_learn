import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { vocabularyData } from '../../data/vocabulary';
import type { VocabularyItem } from '../../data/vocabulary';
import './KotobaReview.css';

export const KotobaReview: React.FC = () => {
  const { memorizedWords, difficultWords, toggleWordStatus, soundOn } = useGame();
  
  // Filtering & index states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'difficult' | 'memorized' | 'unlearned'>('all');
  const [filteredList, setFilteredList] = useState<VocabularyItem[]>(vocabularyData);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filter list when category or status selection changes
  useEffect(() => {
    let result = vocabularyData;
    
    // 1. Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter(item => item.category === selectedCategory);
    }

    // 2. Memorization Status Filter
    if (statusFilter === 'memorized') {
      result = result.filter(item => memorizedWords.includes(item.id));
    } else if (statusFilter === 'difficult') {
      result = result.filter(item => difficultWords.includes(item.id));
    } else if (statusFilter === 'unlearned') {
      result = result.filter(item => !memorizedWords.includes(item.id));
    }

    setFilteredList(result);
    setCurrentIdx(0); // Reset index on filter change
    setIsFlipped(false);
  }, [selectedCategory, statusFilter, memorizedWords, difficultWords]);

  const activeCard: VocabularyItem | undefined = filteredList[currentIdx];

  // Card Flip Audio Sound
  const playLocalSound = (type: 'flip' | 'click' | 'pronounce') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'flip') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(250, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } else if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'pronounce') {
        // Synthesizer voice simulator for fun audio!
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.type = 'triangle';
        osc2.type = 'sine';
        
        // Simulates double vocal hums
        osc1.frequency.setValueAtTime(280, ctx.currentTime);
        osc1.frequency.linearRampToValueAtTime(320, ctx.currentTime + 0.25);
        osc2.frequency.setValueAtTime(140, ctx.currentTime);
        
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.35);
        osc2.stop(ctx.currentTime + 0.35);
      }
    } catch (e) {}
  };

  const handleCardClick = () => {
    playLocalSound('flip');
    setIsFlipped(!isFlipped);
  };

  const handleNextCard = () => {
    if (currentIdx < filteredList.length - 1) {
      playLocalSound('click');
      setCurrentIdx(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevCard = () => {
    if (currentIdx > 0) {
      playLocalSound('click');
      setCurrentIdx(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleStatusToggle = (status: 'memorized' | 'difficult') => {
    if (!activeCard) return;
    
    const isCurrentlyMemorized = memorizedWords.includes(activeCard.id);
    const isCurrentlyDifficult = difficultWords.includes(activeCard.id);

    if (status === 'memorized') {
      if (isCurrentlyMemorized) {
        toggleWordStatus(activeCard.id, 'normal');
      } else {
        toggleWordStatus(activeCard.id, 'memorized');
      }
    } else if (status === 'difficult') {
      if (isCurrentlyDifficult) {
        toggleWordStatus(activeCard.id, 'normal');
      } else {
        toggleWordStatus(activeCard.id, 'difficult');
      }
    }
  };

  const handleSpeakerClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping the card
    playLocalSound('pronounce');
  };

  const categories = [
    { id: 'all', label: 'Semua Kategori' },
    { id: 'salam', label: 'Salam' },
    { id: 'makanan', label: 'Makanan' },
    { id: 'arah', label: 'Arah' },
    { id: 'benda', label: 'Benda' }
  ];

  const statusFilters = [
    { id: 'all', label: 'Semua Status' },
    { id: 'unlearned', label: 'Belum Dihafal' },
    { id: 'difficult', label: '⚠️ Perlu Ulang' },
    { id: 'memorized', label: '⭐ Sudah Hafal' }
  ];

  return (
    <div className="review-container">
      {/* Selector Filters Board */}
      <header className="review-filter-box">
        <h3 style={{ fontSize: '0.95rem', color: '#ffffff', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Saringan Review Kotoba:
        </h3>
        
        {/* Category Filters row */}
        <div className="filter-grid">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`btn-premium ${selectedCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Status Filters row */}
        <div className="filter-grid" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
          {statusFilters.map(filter => (
            <button
              key={filter.id}
              className={`btn-premium ${statusFilter === filter.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
              onClick={() => setStatusFilter(filter.id as any)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Flashcards Stage */}
      {activeCard ? (
        <div>
          <div className="flashcard-stage">
            <div 
              className={`flashcard-wrapper-3d ${isFlipped ? 'flipped' : ''}`}
              onClick={handleCardClick}
            >
              {/* CARD FRONT SIDE */}
              <div className="card-side-face card-side-front">
                <span className="badge-neon badge-cyan status-stamp-tag">FRONT SIDE</span>
                
                <button 
                  className="btn-icon-setting status-stamp-audio"
                  onClick={handleSpeakerClick}
                  title="Dengarkan Pelafalan"
                >
                  🔊
                </button>

                <div className="front-japanese-term">
                  {activeCard.japanese}
                </div>

                <div className="front-romaji-term">
                  [{activeCard.romaji}]
                </div>
                
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Klik kartu untuk membalikkan 🔄</span>
              </div>

              {/* CARD BACK SIDE */}
              <div className="card-side-face card-side-back">
                <span className="badge-neon badge-pink status-stamp-tag">BACK SIDE</span>
                
                <div className="back-translation">
                  {activeCard.meaning}
                </div>

                <div className="back-example-box">
                  <div className="back-japanese-ex">{activeCard.example}</div>
                  <div className="back-meaning-ex">Artinya: "{activeCard.exampleMeaning}"</div>
                </div>

                {/* Memorization toggle buttons */}
                <div className="study-markers-container" onClick={(e) => e.stopPropagation()}>
                  <button 
                    className={`btn-marker-pill ${difficultWords.includes(activeCard.id) ? 'active-stamp-difficult' : 'marker-difficult'}`}
                    onClick={() => handleStatusToggle('difficult')}
                  >
                    ⚠️ Perlu Ulang
                  </button>
                  <button 
                    className={`btn-marker-pill ${memorizedWords.includes(activeCard.id) ? 'active-stamp-memorized' : 'marker-memorized'}`}
                    onClick={() => handleStatusToggle('memorized')}
                  >
                    ⭐ Sudah Hafal (+5 XP)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Slider Footer navigations */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
            <button
              className="btn-premium btn-secondary"
              onClick={handlePrevCard}
              disabled={currentIdx === 0}
              style={{ opacity: currentIdx === 0 ? 0.3 : 1 }}
            >
              ← Kotoba Sebelumnya
            </button>

            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Kartu {currentIdx + 1} dari {filteredList.length}
            </span>

            <button
              className="btn-premium btn-secondary"
              onClick={handleNextCard}
              disabled={currentIdx === filteredList.length - 1}
              style={{ opacity: currentIdx === filteredList.length - 1 ? 0.3 : 1 }}
            >
              Kotoba Berikutnya →
            </button>
          </div>
        </div>
      ) : (
        <div className="card-premium" style={{ textAlign: 'center', padding: '3rem' }}>
          <span style={{ fontSize: '3rem' }}>🃏</span>
          <h2 style={{ fontSize: '1.5rem', color: '#ffffff', marginTop: '1rem', marginBottom: '0.5rem' }}>Tidak Ada Kosakata Cocok</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0.25rem auto' }}>
            Tidak ada kosa kata N5 dalam saringan kategori atau status hafalan ini. Silakan ubah saringan filter di atas!
          </p>
        </div>
      )}
    </div>
  );
};
export default KotobaReview;
