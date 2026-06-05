import React from 'react';
import { useGame, achievementList } from '../context/GameContext';
import type { StudyMode } from '../context/GameContext';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const { level, streak, unlockedAchievements, setActiveMode } = useGame();

  // Dynamic titles based on Level
  const getLevelTitle = (lvl: number) => {
    if (lvl === 1) return 'Rookie Samurai 🚶';
    if (lvl === 2) return 'Wandering Ronin ⚔️';
    if (lvl === 3) return 'Shadow Ninja 🥷';
    if (lvl === 4) return 'Kyudo Archer 🏹';
    return 'Shogun Master 👑';
  };

  const coreModes = [
    {
      id: 'chapters',
      title: 'Belajar per Bab',
      desc: 'Pelajari materi tata bahasa N5, kosakata, romaji, aksara, dan kalimat percakapan terstruktur secara bertahap.',
      icon: '📚',
      badge: 'Teori & Struktur'
    },
    {
      id: 'kotoba',
      title: 'Review Kotoba',
      desc: 'Uji dan latih ingatan kosakata Jepang N5 Anda dengan flashcard 3D flip interaktif dan saringan penanda sulit.',
      icon: '🃏',
      badge: 'Kosakata (Vocab)'
    },
    {
      id: 'kanji_study',
      title: 'Belajar Kanji',
      desc: 'Pelajari cara membaca, makna, dan latih menulis 30 Kanji dasar JLPT N5 sebelum menguji kekuatanmu di Kanji Boss Fight!',
      icon: '✍️',
      badge: 'Kanji Dojo'
    }
  ];

  const gameModes = [
    {
      id: 'adventure',
      title: 'Adventure Quest',
      desc: 'Mulailah petualangan bergaya visual novel RPG dan latih percakapan N5 nyata dengan NPC di jalanan Neo-Tokyo.',
      icon: '🗺️',
      badge: 'Interactive Story'
    },
    {
      id: 'runner',
      title: 'Kana Neon Runner',
      desc: 'Uji refleks ingatan Hiragana & Katakana Anda dalam game aksi lari neon berkecepatan tinggi.',
      icon: '⚡',
      badge: 'Arcade Reflex'
    },
    {
      id: 'connector',
      title: 'Particle Connector',
      desc: 'Sambungkan tata bahasa rumpang N5 menggunakan partikel yang tepat untuk mengalirkan sirkuit tenaga.',
      icon: '🔋',
      badge: 'Grammar Puzzle'
    },
    {
      id: 'boss',
      title: 'Kanji Boss Fight',
      desc: 'Gunakan kekuatan pengetahuan Kanji N5 Anda untuk menyerang monster raksasa dalam mode pertarungan RPG klasik.',
      icon: '⚔️',
      badge: 'Boss Battler'
    }
  ];

  return (
    <div className="dashboard-container">
      {/* Welcome Hero Banner with Mascot */}
      <header className="hero-banner">
        <img 
          className="mascot-hero-img" 
          src="/mascot.png" 
          alt="Cyber Kitsune Guide"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Nihon';
          }}
        />
        <div className="hero-info">
          <div className="hero-level-title">{getLevelTitle(level)}</div>
          <h1>Selamat Datang Kembali, Penjelajah!</h1>
          <p className="hero-subtitle">
            Kitsune pemandumu siap membantumu menguasai Bahasa Jepang tingkat N5. Saat ini streak belajarmu aktif selama <strong>{streak} hari berturut-turut</strong>. Pilih tantangan belajarmu di bawah ini!
          </p>
        </div>
      </header>

      {/* Select Learning Mode Section */}
      <section>
        <h2 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>📚</span> Modul Pembelajaran Utama (Syllabus Core)
        </h2>
        <div className="dashboard-grid" style={{ marginBottom: '2.5rem' }}>
          {coreModes.map((mode) => (
            <div 
              key={mode.id}
              className="card-premium mode-card"
              style={{ borderLeft: '4px solid var(--color-primary)' }}
              onClick={() => setActiveMode(mode.id as StudyMode)}
            >
              <div>
                <div className="mode-card-header">
                  <span className="mode-card-icon">{mode.icon}</span>
                  <span className="badge-neon badge-cyan">{mode.badge}</span>
                </div>
                <h3 className="mode-card-title">{mode.title}</h3>
                <p className="mode-card-desc">{mode.desc}</p>
              </div>
              <div className="mode-card-footer">
                <span>Mulai Belajar</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>🎮</span> Gamifikasi & Latihan Interaktif
        </h2>
        <div className="dashboard-grid">
          {gameModes.map((mode) => (
            <div 
              key={mode.id}
              className="card-premium mode-card"
              onClick={() => setActiveMode(mode.id as StudyMode)}
            >
              <div>
                <div className="mode-card-header">
                  <span className="mode-card-icon">{mode.icon}</span>
                  <span className="badge-neon badge-pink">{mode.badge}</span>
                </div>
                <h3 className="mode-card-title">{mode.title}</h3>
                <p className="mode-card-desc">{mode.desc}</p>
              </div>
              <div className="mode-card-footer">
                <span>Mulai Bermain</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <h2>Lencana & Pencapaian ({unlockedAchievements.length}/{achievementList.length})</h2>
        <div className="achievements-grid">
          {achievementList.map((ach) => {
            const isUnlocked = unlockedAchievements.includes(ach.id);
            return (
              <div 
                key={ach.id} 
                className={`achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                title={isUnlocked ? `Terbuka! Bonus +${ach.xpBonus} XP diperoleh.` : 'Belum terbuka'}
              >
                <div className="achievement-icon-wrapper">
                  {ach.icon}
                </div>
                <div className="achievement-details">
                  <div className="achievement-title">{ach.title}</div>
                  <div className="achievement-desc">{ach.description}</div>
                  {isUnlocked && <span className="achievement-xp-badge">+{ach.xpBonus} XP</span>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
export default Dashboard;
