import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import './AdventureMode.css';

interface AdventureStep {
  id: number;
  location: string;
  npcName: string;
  npcDialogue: string;
  npcDialogueJapanese?: string;
  question: string;
  options: { text: string; isCorrect: boolean; feedback: string }[];
  xpReward: number;
}

const ADVENTURE_STEPS: AdventureStep[] = [
  {
    id: 1,
    location: 'Stasiun Shibuya 🚉',
    npcName: 'Kitsune Guide',
    npcDialogue: 'Selamat datang di Neo-Tokyo! Nama saya Kitsune. Mari kita belajar menyapa orang lokal terlebih dahulu. Seseorang mendekati kita dan membungkuk seraya berkata:',
    npcDialogueJapanese: '「はじめまして、よろしくおねがいします！」 (Hajimemashite, yoroshiku onegaishimasu!)',
    question: 'Pilih respon percakapan pemula yang paling sopan dan tepat:',
    options: [
      { 
        text: 'こちらこそ、よろしくお願いします！ (Kochira koso, yoroshiku onegaishimasu!)', 
        isCorrect: true, 
        feedback: 'Tepat sekali! "こちらこそ" (Kochira koso) berarti "saya juga". Ini adalah respon balasan paling sopan saat pertama kali berkenalan.' 
      },
      { 
        text: 'おやすみなさい！ (Oyasuminasai!)', 
        isCorrect: false, 
        feedback: 'Kurang tepat. "Oyasuminasai" berarti "Selamat tidur/malam". Sungguh canggung mengatakannya di awal perkenalan.' 
      },
      { 
        text: 'さようなら！ (Sayounara!)', 
        isCorrect: false, 
        feedback: 'Bukan itu. "Sayounara" adalah salam perpisahan formal. Anda baru saja bertemu dengannya!' 
      }
    ],
    xpReward: 30
  },
  {
    id: 2,
    location: 'Kedai Ramen Ichiraku 🍜',
    npcName: 'Paman Ramen (Chef)',
    npcDialogue: 'Selamat datang! Kamu pasti lelah setelah perjalanan jauh. Silakan duduk. Untuk menemani ramen hangatmu, minuman apa yang ingin kamu pesan?',
    npcDialogueJapanese: '「いらっしゃいませ！お飲み物は何にしますか？」 (Irasshaimase! Onomimono wa nan ni shimasu ka?)',
    question: 'Katakan bahwa kamu ingin meminta segelas "Air Minum" dengan sopan:',
    options: [
      { 
        text: 'ラーメンを一杯ください。 (Ramen o ippai kudasai.)', 
        isCorrect: false, 
        feedback: 'Waduh! Itu artinya "Tolong berikan semangkuk ramen". Padahal koki menanyakan minuman.' 
      },
      { 
        text: 'お水を一杯ください。 (Omizu o ippai kudasai.)', 
        isCorrect: true, 
        feedback: 'Bagus! "お水" (Omizu) adalah air minum. Ditambah kata sandang "kudasai" membuat pesananmu sangat sopan.' 
      },
      { 
        text: 'こんにちは！ (Konnichiwa!)', 
        isCorrect: false, 
        feedback: 'Aduh, "Konnichiwa" adalah sapaan halo. Koki sedang menanti pesanan minumanmu, bukan sekadar halo.' 
      }
    ],
    xpReward: 35
  },
  {
    id: 3,
    location: 'Pos Polisi Shibuya (Kōban) 👮',
    npcName: 'Polisi Shibuya',
    npcDialogue: 'Permisi! Kamu terlihat kebingungan membawa tas besar. Apakah kamu sedang mencari stasiun kereta bawah tanah Shibuya?',
    npcDialogueJapanese: '「こんにちは、どうしましたか？道を迷いましたか？」 (Konnichiwa, dou shimashita ka? Michi o mayoimashita ka?)',
    question: 'Tanyakan kepada polisi tersebut di mana letak "Stasiun Shibuya" dengan benar:',
    options: [
      { 
        text: '渋谷駅はどこですか。 (Shibuya-eki wa doko desu ka?)', 
        isCorrect: true, 
        feedback: 'Luar biasa! "渋谷駅" (Shibuya-eki) berarti Stasiun Shibuya, dan "doko desu ka" menanyakan lokasi dengan sopan.' 
      },
      { 
        text: '切符はどこですか。 (Kippu wa doko desu ka?)', 
        isCorrect: false, 
        feedback: 'Salah sasaran. "Kippu" adalah tiket kereta. Kamu ingin pergi ke stasiunnya dulu sebelum membeli tiket.' 
      },
      { 
        text: '交番はどこですか。 (Kouban wa doko desu ka?)', 
        isCorrect: false, 
        feedback: 'Lucu sekali! "Kouban" adalah pos polisi. Kamu sedang berbicara dengan polisi di pos polisi tersebut sekarang.' 
      }
    ],
    xpReward: 40
  }
];

export const AdventureMode: React.FC = () => {
  const { addXp, soundOn, setActiveMode, addCoins } = useGame();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [storyComplete, setStoryComplete] = useState(false);

  const step = ADVENTURE_STEPS[currentStepIndex];

  // Helper sound generator using Web Audio API
  const playLocalSound = (type: 'correct' | 'wrong' | 'success') => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      
      if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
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
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'success') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24); // C6
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch (e) {}
  };

  const handleOptionClick = (optionIndex: number, isCorrect: boolean) => {
    if (answered) return;
    setSelectedOptionIndex(optionIndex);
    setAnswered(true);

    if (isCorrect) {
      playLocalSound('correct');
      addXp(step.xpReward);
    } else {
      playLocalSound('wrong');
    }
  };

  const handleNextClick = () => {
    setSelectedOptionIndex(null);
    setAnswered(false);

    if (currentStepIndex < ADVENTURE_STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      playLocalSound('success');
      setStoryComplete(true);
      addCoins(50); // Hadiah +50 NY saat menyelesaikan cerita
    }
  };

  const restartAdventure = () => {
    setCurrentStepIndex(0);
    setSelectedOptionIndex(null);
    setAnswered(false);
    setStoryComplete(false);
  };

  if (storyComplete) {
    return (
      <div className="adventure-container">
        <div className="card-premium adventure-card" style={{ textAlign: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: '4rem' }}>🏆</span>
          <h2 style={{ fontSize: '2rem', background: 'linear-gradient(90deg, var(--color-primary), var(--color-success))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Petualangan Selesai!
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            Luar biasa! Kamu telah berhasil menaklukkan seluruh tantangan percakapan dasar N5 di Shibuya bersama Kitsune. Semua XP telah masuk ke akun belajarmu.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-premium btn-primary" onClick={() => setActiveMode('home')}>
              Kembali ke Dashboard
            </button>
            <button className="btn-premium btn-secondary" onClick={restartAdventure}>
              Ulangi Cerita 🔄
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="adventure-container">
      <div className="card-premium adventure-card">
        {/* Progress location indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <span className="badge-neon badge-cyan">{step.location}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Tantangan {currentStepIndex + 1} dari {ADVENTURE_STEPS.length}
          </span>
        </div>

        {/* Character Dialogue Box */}
        <div className="character-arena">
          <div className="character-portrait-wrapper">
            <img 
              className="npc-portrait" 
              src={currentStepIndex === 0 ? "/mascot.png" : "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=" + step.npcName} 
              alt={step.npcName}
            />
            <span className="npc-name-tag">{step.npcName}</span>
          </div>

          <div className="dialog-bubble">
            <p className="dialog-text">{step.npcDialogue}</p>
            {step.npcDialogueJapanese && (
              <p className="dialog-japanese">{step.npcDialogueJapanese}</p>
            )}
          </div>
        </div>

        {/* Question Area */}
        <div style={{ marginTop: '0.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#ffffff' }}>
            {step.question}
          </h3>

          <div className="choices-container">
            {step.options.map((opt, idx) => {
              let choiceClass = '';
              if (answered) {
                if (opt.isCorrect) choiceClass = 'correct';
                else if (idx === selectedOptionIndex) choiceClass = 'wrong';
              }

              return (
                <button
                  key={idx}
                  className={`btn-choice ${choiceClass}`}
                  disabled={answered}
                  onClick={() => handleOptionClick(idx, opt.isCorrect)}
                >
                  <span>{opt.text}</span>
                  <span className="choice-marker">PILIHAN {idx + 1}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Feedback & Action buttons */}
        {answered && selectedOptionIndex !== null && (
          <div className={`adventure-feedback ${step.options[selectedOptionIndex].isCorrect ? '' : 'wrong-feedback'}`}>
            <strong style={{ color: '#ffffff' }}>
              {step.options[selectedOptionIndex].isCorrect ? '✅ Jawaban Benar! (Bonus +' + step.xpReward + ' XP)' : '❌ Coba Lagi!'}
            </strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {step.options[selectedOptionIndex].feedback}
            </p>
            
            {step.options[selectedOptionIndex].isCorrect && (
              <button 
                className="btn-premium btn-primary" 
                style={{ alignSelf: 'flex-end', marginTop: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                onClick={handleNextClick}
              >
                {currentStepIndex === ADVENTURE_STEPS.length - 1 ? 'Selesaikan Petualangan 🏆' : 'Lanjutkan ➔'}
              </button>
            )}
            
            {!step.options[selectedOptionIndex].isCorrect && (
              <button 
                className="btn-premium btn-secondary" 
                style={{ alignSelf: 'flex-end', marginTop: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                onClick={() => {
                  setAnswered(false);
                  setSelectedOptionIndex(null);
                }}
              >
                Coba Jawaban Lain 🔄
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default AdventureMode;
