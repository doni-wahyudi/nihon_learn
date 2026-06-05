import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AdventureMode from './components/Adventure/AdventureMode';
import KanaRunner from './components/Games/KanaRunner';
import ParticleConnector from './components/Games/ParticleConnector';
import KanjiBoss from './components/Games/KanjiBoss';
import Shop from './components/Shop';
import AuthPage from './components/Auth/AuthPage';
import ChapterStudy from './components/Chapters/ChapterStudy';
import KotobaReview from './components/Kotoba/KotobaReview';
import KanjiStudy from './components/Kanji/KanjiStudy';

import './styles/global.css';

const AppContent: React.FC = () => {
  const { activeMode, currentUser } = useGame();

  // Authentication shield gate
  if (!currentUser) {
    return <AuthPage />;
  }

  const renderActiveScreen = () => {
    switch (activeMode) {
      case 'home':
        return <Dashboard />;
      case 'chapters':
        return <ChapterStudy />;
      case 'kotoba':
        return <KotobaReview />;
      case 'kanji_study':
        return <KanjiStudy />;
      case 'adventure':
        return <AdventureMode />;
      case 'runner':
        return <KanaRunner />;
      case 'connector':
        return <ParticleConnector />;
      case 'boss':
        return <KanjiBoss />;
      case 'shop':
        return <Shop />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <Sidebar />
      <main className="main-content">
        {renderActiveScreen()}
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;
