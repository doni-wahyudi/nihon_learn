import React from 'react';
import { useGame } from '../context/GameContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const {
    xp,
    level,
    streak,
    soundOn,
    setSoundOn,
    setActiveMode,
    getXpForNextLevel,
    // Add economy
    coins,
    equippedCosmetic
  } = useGame();

  const xpNeeded = getXpForNextLevel();
  const xpPercentage = Math.min((xp / xpNeeded) * 100, 100);

  const getCosmeticOverlay = () => {
    if (equippedCosmetic === 'visor') {
      return <span className="avatar-accessory-visor">🕶️</span>;
    }
    if (equippedCosmetic === 'crown') {
      return <span className="avatar-accessory-crown">👑</span>;
    }
    return null;
  };

  return (
    <nav className="navbar-premium">
      <div className="nav-brand" onClick={() => setActiveMode('home')}>
        <span className="nav-brand-logo">NihonQuest</span>
        <span className="badge-neon badge-cyan">N5</span>
      </div>

      <div className="nav-stats">
        {/* XP Level Widget */}
        <div className="xp-container">
          <div className="xp-label">
            <span>LEVEL {level}</span>
            <span>{xp} / {xpNeeded} XP</span>
          </div>
          <div className="xp-bar-outer">
            <div 
              className="xp-bar-inner" 
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>

        {/* Coins Wallet Widget */}
        <div className="coins-widget" onClick={() => setActiveMode('shop')} title="Neon Yen - Buka Toko!">
          <span className="coin-icon">🪙</span>
          <span>{coins} NY</span>
        </div>

        {/* Streak Widget */}
        <div className="streak-widget" title="Daily study streak!">
          <span className="streak-flame">🔥</span>
          <span>{streak} Hari</span>
        </div>

        {/* Settings Widget */}
        <div className="settings-widget">
          <button 
            className={`btn-icon-setting ${soundOn ? 'active' : ''}`}
            onClick={() => setSoundOn(!soundOn)}
            title={soundOn ? "Mute Suara" : "Aktifkan Suara"}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>

          {/* User Character Mascot with accessories */}
          <div className="user-profile-circle-container">
            {getCosmeticOverlay()}
            <div className="user-profile-circle" onClick={() => setActiveMode('home')} title="Masuk ke Dashboard">
              <img 
                className="user-profile-img" 
                src="/mascot.png" 
                alt="Mascot Avatar"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Nihon';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
