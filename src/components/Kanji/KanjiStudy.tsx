import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { kanjiBossData } from '../../data/kanji';
import type { KanjiItem } from '../../data/kanji';
import './KanjiStudy.css';

export const KanjiStudy: React.FC = () => {
  const { masteredKanji, toggleKanjiMastery, soundOn, addXp, addCoins } = useGame();
  
  // Filtering & Modal States
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'mastered' | 'unmastered'>('all');
  
  // Canvas Drawing States
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  // Quick Self-Test States
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState<{
    text: string;
    correct: string;
    options: string[];
    answered: boolean;
    userChoice: string | null;
    isCorrect: boolean | null;
  } | null>(null);

  // Audio synthetics
  const playLocalSound = (type: 'draw' | 'click' | 'clear' | 'correct' | 'wrong') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(550, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'clear') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'correct') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
        osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.3);
        osc2.stop(ctx.currentTime + 0.3);
      } else if (type === 'wrong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {}
  };

  // Filtered Kanji list computation
  const filteredKanjiList = kanjiBossData.filter((k) => {
    const matchesSearch = 
      k.char.includes(searchQuery) || 
      k.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.onyomi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.kunyomi.toLowerCase().includes(searchQuery.toLowerCase());
    
    const isMastered = masteredKanji.includes(k.id);
    
    if (filterMode === 'mastered') return matchesSearch && isMastered;
    if (filterMode === 'unmastered') return matchesSearch && !isMastered;
    return matchesSearch;
  });

  // Handle Kanji Click to open detailed modal
  const handleKanjiOpen = (item: KanjiItem) => {
    playLocalSound('click');
    setSelectedKanji(item);
    setQuizActive(false);
    setQuizQuestion(null);
  };

  // Close detailed modal
  const handleKanjiClose = () => {
    playLocalSound('click');
    setSelectedKanji(null);
    setQuizActive(false);
    setQuizQuestion(null);
  };

  // Drawing Pad Canvas Initialization
  useEffect(() => {
    if (selectedKanji && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // High DPI canvas scaling setup
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#00f5ff'; // Glowing Cyber Neon Cyan
        ctx.lineWidth = 5;
        
        // Clean slate gray background grid helper
        drawGridHelpers(ctx, rect.width, rect.height);
      }
    }
  }, [selectedKanji]);

  // Draw dashed guide lines in Dojo Canvas
  const drawGridHelpers = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    // Horizontal center
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Vertical center
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    ctx.setLineDash([]); // Reset
    ctx.strokeStyle = '#00f5ff'; // Restore brush
    ctx.lineWidth = 5.5;
  };

  // Canvas Stroke Action Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const drawStroke = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    playLocalSound('clear');
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      drawGridHelpers(ctx, rect.width, rect.height);
    }
  };

  // Quick Self-Test Generation
  const startSelfTest = () => {
    if (!selectedKanji) return;
    playLocalSound('click');
    
    // Choose randomly between testing Onyomi, Kunyomi, or Meaning
    const testTypes = ['meaning', 'onyomi', 'kunyomi'];
    const selectedType = testTypes[Math.floor(Math.random() * testTypes.length)];
    
    let text = '';
    let correct = '';
    let wrongOptions: string[] = [];

    if (selectedType === 'meaning') {
      text = `Apa arti/makna utama dari Kanji "${selectedKanji.char}"?`;
      correct = selectedKanji.meaning;
      wrongOptions = kanjiBossData
        .filter(k => k.id !== selectedKanji.id)
        .map(k => k.meaning);
    } else if (selectedType === 'onyomi') {
      text = `Bagaimanakah cara baca Onyomi dari Kanji "${selectedKanji.char}"?`;
      correct = selectedKanji.onyomi;
      wrongOptions = kanjiBossData
        .filter(k => k.id !== selectedKanji.id)
        .map(k => k.onyomi);
    } else {
      text = `Bagaimanakah cara baca Kunyomi dari Kanji "${selectedKanji.char}"?`;
      correct = selectedKanji.kunyomi;
      wrongOptions = kanjiBossData
        .filter(k => k.id !== selectedKanji.id && k.kunyomi !== 'N/A')
        .map(k => k.kunyomi);
    }

    // Pick 2 unique wrong options
    const uniqueWrongs: string[] = [];
    while (uniqueWrongs.length < 2 && wrongOptions.length > 0) {
      const pick = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
      if (!uniqueWrongs.includes(pick) && pick !== correct) {
        uniqueWrongs.push(pick);
      }
    }

    // Shuffle options
    const options = [correct, ...uniqueWrongs].sort(() => Math.random() - 0.5);

    setQuizQuestion({
      text,
      correct,
      options,
      answered: false,
      userChoice: null,
      isCorrect: null
    });
    setQuizActive(true);
  };

  // Handle self-test option select
  const handleQuizAnswer = (option: string) => {
    if (!quizQuestion || quizQuestion.answered) return;
    
    const isCorrect = option === quizQuestion.correct;
    
    if (isCorrect) {
      playLocalSound('correct');
      // Award +5 XP for completing a quick quiz
      addXp(5);
      addCoins(2);
    } else {
      playLocalSound('wrong');
    }

    setQuizQuestion(prev => prev ? {
      ...prev,
      answered: true,
      userChoice: option,
      isCorrect
    } : null);
  };

  return (
    <div className="kanji-study-container">
      {/* Header Panel */}
      <header className="kanji-study-header">
        <h1 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, #ffffff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Pusat Pelatihan Kanji (Kanji Dōjō) ✍️
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Pelajari, latih goresan menulis, dan uji pemahaman 30 Kanji dasar JLPT N5 secara visual sebelum bertarung di Kanji Boss Fight!
        </p>
      </header>

      {/* Filter and Stats Bar */}
      <div className="dojo-filter-bar">
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`btn-premium ${filterMode === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('all')}
          >
            Semua ({kanjiBossData.length})
          </button>
          <button
            className={`btn-premium ${filterMode === 'mastered' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('mastered')}
          >
            Sudah Dikuasai ⭐ ({masteredKanji.length})
          </button>
          <button
            className={`btn-premium ${filterMode === 'unmastered' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
            onClick={() => setFilterMode('unmastered')}
          >
            Belum Dikuasai 📖 ({kanjiBossData.length - masteredKanji.length})
          </button>
        </div>

        {/* Live Search input */}
        <input
          className="input-premium search-kanji-input"
          type="text"
          placeholder="Cari kanji, arti, onyomi, kunyomi..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Progress Dojo Meter */}
      <div className="card-premium dojo-progress-box" style={{ padding: '1.25rem', marginBottom: '1rem', borderLeft: '4px solid var(--color-warning)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Tingkat Penguasaan Kanji Dojo:</span>
          <span className="badge-neon badge-gold" style={{ fontSize: '0.75rem', fontWeight: 800 }}>
            {masteredKanji.length} / {kanjiBossData.length} KANJI DIKUASAI
          </span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '999px', overflow: 'hidden' }}>
          <div 
            style={{ 
              width: `${(masteredKanji.length / kanjiBossData.length) * 100}%`, 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--color-warning), var(--color-primary))',
              boxShadow: 'var(--glow-gold)',
              transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}
          />
        </div>
      </div>

      {/* Grid of Kanji Cards */}
      {filteredKanjiList.length > 0 ? (
        <div className="kanji-grid">
          {filteredKanjiList.map((item) => {
            const isMastered = masteredKanji.includes(item.id);
            return (
              <div
                key={item.id}
                className={`card-premium kanji-card ${isMastered ? 'mastered' : ''}`}
                onClick={() => handleKanjiOpen(item)}
              >
                {/* Stamp mastery mark */}
                {isMastered && <div className="kanji-mastery-star" title="Telah Dikuasai">⭐</div>}
                
                <div className="kanji-glyph-display">{item.char}</div>
                <h3 className="kanji-card-meaning">{item.meaning}</h3>
                
                <div className="kanji-readings-row">
                  <div className="reading-block">
                    <span className="read-label">ON:</span>
                    <span className="read-value">{item.onyomi.split(' ')[0]}</span>
                  </div>
                  <div className="reading-block">
                    <span className="read-label">KUN:</span>
                    <span className="read-value">{item.kunyomi.split(' ')[0]}</span>
                  </div>
                </div>

                <div className="kanji-card-footer">
                  <span>Latih Kanji</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card-premium" style={{ textAlign: 'center', padding: '4rem' }}>
          <span style={{ fontSize: '3rem' }}>✍️</span>
          <h2 style={{ fontSize: '1.5rem', color: '#ffffff', marginTop: '1rem', marginBottom: '0.5rem' }}>Kanji Tidak Ditemukan</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0.25rem auto' }}>
            Tidak ada N5 kanji yang cocok dengan pencarian atau filter status Anda saat ini.
          </p>
        </div>
      )}

      {/* DETAILED DOJO CANVAS MODAL */}
      {selectedKanji && (
        <div className="dojo-modal-overlay">
          <div className="card-premium dojo-modal-card">
            
            {/* Modal header details */}
            <div className="dojo-modal-header">
              <div>
                <span className="badge-neon badge-cyan">JLPT N5 KANJI DOJO</span>
                <h2 style={{ fontSize: '1.75rem', marginTop: '0.25rem', color: '#ffffff' }}>
                  Kanji: <strong style={{ color: 'var(--color-primary)' }}>{selectedKanji.char}</strong> ({selectedKanji.meaning})
                </h2>
              </div>
              <button className="btn-premium btn-secondary modal-close-btn" onClick={handleKanjiClose}>
                Tutup Dojo 🚪
              </button>
            </div>

            {/* Modal split grid body */}
            <div className="dojo-modal-body">
              
              {/* LEFT COLUMN: Stroke Practice Drawing Pad Canvas */}
              <div className="dojo-practice-col">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>🖌️</span> Pad Goresan Tulis (Stroke Pad)
                  </h4>
                  <button className="btn-premium btn-secondary" style={{ padding: '0.25rem 0.65rem', fontSize: '0.75rem' }} onClick={clearCanvas}>
                    Hapus Papan 🧹
                  </button>
                </div>

                <div className="canvas-wrapper">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={drawStroke}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={drawStroke}
                    onTouchEnd={stopDrawing}
                  />
                  <div className="canvas-placeholder-char">{selectedKanji.char}</div>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem', textAlign: 'center' }}>
                  Gunakan kursor mouse atau sentuhan jari Anda di atas bayangan huruf di atas untuk latihan menulis!
                </p>
              </div>

              {/* RIGHT COLUMN: Kanji Info, Boss Info, Self Test */}
              <div className="dojo-info-col">
                {/* 1. Readings Box */}
                <div className="dojo-info-box">
                  <h4 className="info-box-title">📖 Info Pembacaan (Readings)</h4>
                  <div className="info-reading-row">
                    <strong>Onyomi (Mandarin):</strong>
                    <span className="reading-text-highlight">{selectedKanji.onyomi}</span>
                  </div>
                  <div className="info-reading-row" style={{ marginTop: '0.5rem' }}>
                    <strong>Kunyomi (Jepang):</strong>
                    <span className="reading-text-highlight">{selectedKanji.kunyomi}</span>
                  </div>
                </div>

                {/* 2. Guardian Boss Preview */}
                <div className="dojo-info-box" style={{ borderLeftColor: 'var(--color-pink)' }}>
                  <h4 className="info-box-title">⚔️ Guardian Monster Terkait</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Kanji ini menjaga segel dari monster:
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                    <strong style={{ color: 'var(--color-pink)', fontSize: '0.9rem' }}>{selectedKanji.bossName}</strong>
                    <span className="badge-neon badge-pink" style={{ fontSize: '0.7rem' }}>HP: {selectedKanji.bossHp}</span>
                  </div>
                </div>

                {/* 3. Mastery Action Toggle */}
                <button
                  className={`btn-premium ${masteredKanji.includes(selectedKanji.id) ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', background: masteredKanji.includes(selectedKanji.id) ? '' : 'linear-gradient(90deg, var(--color-warning), var(--color-primary))', color: masteredKanji.includes(selectedKanji.id) ? '' : 'var(--bg-primary)' }}
                  onClick={() => toggleKanjiMastery(selectedKanji.id)}
                >
                  {masteredKanji.includes(selectedKanji.id) 
                    ? '⭐ KANJI TELAH DIKUASAI (Klik untuk Batal)' 
                    : '✍️ TANDAI SEBAGAI DIKUASAI (+10 XP & +5 NY)'
                  }
                </button>

                {/* 4. Interactive Self-Test Section */}
                <div className="dojo-info-box" style={{ borderLeftColor: '#00f5ff' }}>
                  <h4 className="info-box-title">🧠 Uji Mandiri Cepat (Dojo Quiz)</h4>
                  
                  {!quizActive ? (
                    <div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                        Uji memori Anda mengenai cara baca atau arti dari Kanji ini secara instan!
                      </p>
                      <button className="btn-premium btn-secondary" style={{ width: '100%', padding: '0.5rem', fontSize: '0.8rem' }} onClick={startSelfTest}>
                        Mulai Uji Mandiri 🚀
                      </button>
                    </div>
                  ) : (
                    quizQuestion && (
                      <div className="dojo-quiz-box">
                        <p className="quiz-question-text">{quizQuestion.text}</p>
                        
                        <div className="quiz-options-list">
                          {quizQuestion.options.map((opt, oIdx) => {
                            let btnStyle = {};
                            const isChosen = quizQuestion.userChoice === opt;
                            const isCorrectOpt = opt === quizQuestion.correct;
                            
                            if (quizQuestion.answered) {
                              if (isCorrectOpt) {
                                btnStyle = { borderColor: 'var(--color-success)', background: 'rgba(57,255,20,0.1)', color: '#ffffff' };
                              } else if (isChosen && !quizQuestion.isCorrect) {
                                btnStyle = { borderColor: 'var(--color-pink)', background: 'rgba(255,0,127,0.1)', color: '#ffffff' };
                              } else {
                                btnStyle = { opacity: 0.5 };
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                className={`btn-premium btn-secondary quiz-opt-btn ${isChosen ? 'chosen' : ''}`}
                                style={{ ...btnStyle, width: '100%', padding: '0.45rem', fontSize: '0.8rem', textAlign: 'left', marginBottom: '0.35rem' }}
                                onClick={() => handleQuizAnswer(opt)}
                                disabled={quizQuestion.answered}
                              >
                                {oIdx + 1}. {opt}
                              </button>
                            );
                          })}
                        </div>

                        {/* Quiz result message */}
                        {quizQuestion.answered && (
                          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', textAlign: 'center', fontWeight: 'bold' }}>
                            {quizQuestion.isCorrect ? (
                              <span style={{ color: 'var(--color-success)' }}>✓ JAWABAN BENAR! (+5 XP & +2 NY) 🎉</span>
                            ) : (
                              <span style={{ color: 'var(--color-pink)' }}>⚠️ SALAH! Jawaban Benar: {quizQuestion.correct}</span>
                            )}
                            <button className="btn-premium btn-primary" style={{ display: 'block', margin: '0.5rem auto 0', padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={startSelfTest}>
                              Coba Kuis Lain 🔄
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  )}
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default KanjiStudy;
