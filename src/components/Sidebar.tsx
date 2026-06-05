import React from 'react';
import { useGame } from '../context/GameContext';
import type { StudyMode } from '../context/GameContext';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const { activeMode, setActiveMode, resetGame, logoutUser, currentUser } = useGame();

  const menuItems = [
    { id: 'home', title: 'Dashboard', icon: '⛩️' },
    { id: 'chapters', title: 'Belajar per Bab', icon: '📚' },
    { id: 'kotoba', title: 'Review Kotoba', icon: '🃏' },
    { id: 'kanji_study', title: 'Belajar Kanji', icon: '✍️' },
    { id: 'adventure', title: 'Adventure Quest', icon: '🗺️' },
    { id: 'runner', title: 'Kana Neon Runner', icon: '⚡' },
    { id: 'connector', title: 'Particle Connector', icon: '🔋' },
    { id: 'boss', title: 'Kanji Boss Fight', icon: '⚔️' },
    { id: 'shop', title: 'Arcade Shop', icon: '🛒' }
  ];

  return (
    <aside className="sidebar-premium">
      <div className="sidebar-menu">
        <div className="sidebar-heading">MAIN MENU</div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${activeMode === item.id ? 'active' : ''}`}
            onClick={() => setActiveMode(item.id as StudyMode)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        {currentUser && (
          <div style={{ marginBottom: '0.75rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 600 }}>
              User: <strong style={{ color: 'var(--color-primary)' }}>{currentUser}</strong>
            </div>
            <button 
              className="reset-game-btn" 
              style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)', marginBottom: '0.25rem' }} 
              onClick={logoutUser}
            >
              Keluar Sesi (Logout) 🚪
            </button>
          </div>
        )}
        <button className="reset-game-btn" onClick={resetGame}>
          Reset Progress
        </button>
        <div className="credits-text">
          NihonQuest v1.0.0
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
