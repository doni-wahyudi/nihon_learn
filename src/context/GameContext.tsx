import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
}

export const achievementList: Achievement[] = [
  { id: 'first_steps', title: 'First Steps', description: 'Memulai petualangan belajar bahasa Jepang', icon: '🚶', xpBonus: 50 },
  { id: 'kana_runner', title: 'Neon Runner', description: 'Mendapatkan skor pertama di Kana Neon Runner', icon: '⚡', xpBonus: 100 },
  { id: 'perfect_particles', title: 'Sirkuit Stabil', description: 'Menghubungkan semua partikel dengan benar', icon: '🔋', xpBonus: 150 },
  { id: 'boss_slayer', title: 'Guardian Defeated', description: 'Mengalahkan Kanji Boss pertama Anda', icon: '⚔️', xpBonus: 200 },
  { id: 'streak_3', title: 'Murid Setia', description: 'Mempertahankan streak belajar selama 3 hari', icon: '🔥', xpBonus: 300 }
];

export type StudyMode = 'home' | 'adventure' | 'runner' | 'connector' | 'boss' | 'shop' | 'chapters' | 'kotoba' | 'kanji_study';

interface GameState {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  unlockedAchievements: string[];
  activeMode: StudyMode;
  soundOn: boolean;
  bgMusicOn: boolean;
  coins: number;
  unlockedCosmetics: string[];
  equippedCosmetic: string | null;
  potions: number;
  timeFreezes: number;
  // Added for chapters and flashcards
  completedChapters: number[];
  memorizedWords: string[];
  difficultWords: string[];
  masteredKanji: string[];
}

interface GameContextType extends GameState {
  currentUser: string | null;
  addXp: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  updateStreak: () => void;
  setActiveMode: (mode: StudyMode) => void;
  setSoundOn: (on: boolean) => void;
  setBgMusicOn: (on: boolean) => void;
  resetGame: () => void;
  getXpForNextLevel: () => number;
  
  // Coin & Shop
  addCoins: (amount: number) => void;
  buyItem: (id: string, price: number, type: 'cosmetic' | 'potion' | 'freeze') => boolean;
  equipCosmetic: (id: string | null) => void;
  usePotion: () => boolean;
  useTimeFreeze: () => boolean;
  playAudio: (type: 'correct' | 'wrong' | 'levelUp' | 'achievement' | 'click' | 'slash' | 'heal' | 'freeze') => void;
  
  // Authenticators
  loginUser: (username: string, password: string) => { success: boolean; message: string };
  registerUser: (username: string, password: string) => { success: boolean; message: string };
  logoutUser: () => void;

  // Chapter & flashcards functions
  completeChapter: (chapterId: number) => void;
  toggleWordStatus: (wordId: string, status: 'memorized' | 'difficult' | 'normal') => void;
  toggleKanjiMastery: (kanjiId: string) => void;
}

const DEFAULT_STATE: GameState = {
  xp: 0,
  level: 1,
  streak: 1,
  lastActiveDate: new Date().toDateString(),
  unlockedAchievements: [],
  activeMode: 'home',
  soundOn: true,
  bgMusicOn: false,
  coins: 150,
  unlockedCosmetics: [],
  equippedCosmetic: null,
  potions: 1,
  timeFreezes: 1,
  completedChapters: [],
  memorizedWords: [],
  difficultWords: [],
  masteredKanji: []
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('nihonquest_active_user');
  });

  const [state, setState] = useState<GameState>(DEFAULT_STATE);

  // Sync active user state load
  useEffect(() => {
    if (currentUser) {
      const savedState = localStorage.getItem(`nihonquest_state_${currentUser}`);
      if (savedState) {
        try {
          setState(JSON.parse(savedState));
        } catch (e) {
          setState(DEFAULT_STATE);
        }
      } else {
        setState(DEFAULT_STATE);
        localStorage.setItem(`nihonquest_state_${currentUser}`, JSON.stringify(DEFAULT_STATE));
      }
    } else {
      setState(DEFAULT_STATE);
    }
  }, [currentUser]);

  // Sync state save
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`nihonquest_state_${currentUser}`, JSON.stringify(state));
    }
  }, [state, currentUser]);

  const getXpForNextLevel = (lvl: number = state.level) => {
    return lvl * 100;
  };

  const addXp = (amount: number) => {
    if (!currentUser) return;
    setState((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let xpNeeded = getXpForNextLevel(newLevel);

      while (newXp >= xpNeeded) {
        newXp -= xpNeeded;
        newLevel += 1;
        xpNeeded = getXpForNextLevel(newLevel);
        
        if (prev.soundOn) {
          playAudioPreset('levelUp');
        }
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel
      };
    });
  };

  const unlockAchievement = (id: string) => {
    if (!currentUser) return;
    setState((prev) => {
      if (prev.unlockedAchievements.includes(id)) return prev;

      const achievement = achievementList.find(a => a.id === id);
      const bonusXp = achievement ? achievement.xpBonus : 0;
      
      setTimeout(() => {
        addXp(bonusXp);
      }, 10);

      if (prev.soundOn) {
        playAudioPreset('achievement');
      }

      return {
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, id]
      };
    });
  };

  const updateStreak = () => {
    if (!currentUser) return;
    const today = new Date().toDateString();
    setState((prev) => {
      if (prev.lastActiveDate === today) return prev;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      let newStreak = prev.streak;
      if (prev.lastActiveDate === yesterdayStr) {
        newStreak += 1;
        if (newStreak === 3) {
          setTimeout(() => unlockAchievement('streak_3'), 50);
        }
      } else {
        newStreak = 1;
      }

      return {
        ...prev,
        streak: newStreak,
        lastActiveDate: today
      };
    });
  };

  const setActiveMode = (mode: StudyMode) => {
    if (!currentUser) return;
    setState(prev => ({ ...prev, activeMode: mode }));
    if (mode !== 'home' && mode !== 'shop') {
      unlockAchievement('first_steps');
    }
  };

  const setSoundOn = (on: boolean) => {
    setState(prev => ({ ...prev, soundOn: on }));
  };

  const setBgMusicOn = (on: boolean) => {
    setState(prev => ({ ...prev, bgMusicOn: on }));
  };

  const resetGame = () => {
    if (!currentUser) return;
    if (window.confirm('Apakah Anda yakin ingin mereset seluruh kemajuan belajar Anda?')) {
      setState({
        ...DEFAULT_STATE,
        lastActiveDate: new Date().toDateString()
      });
      localStorage.removeItem(`nihonquest_state_${currentUser}`);
    }
  };

  // Economy & Shop
  const addCoins = (amount: number) => {
    if (!currentUser) return;
    setState(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const buyItem = (id: string, price: number, type: 'cosmetic' | 'potion' | 'freeze'): boolean => {
    if (!currentUser) return false;
    if (state.coins < price) {
      playAudioPreset('wrong');
      return false;
    }

    setState((prev) => {
      let updatedUnlocked = [...prev.unlockedCosmetics];
      let updatedPotions = prev.potions;
      let updatedTimeFreezes = prev.timeFreezes;

      if (type === 'cosmetic') {
        if (updatedUnlocked.includes(id)) return prev;
        updatedUnlocked.push(id);
      } else if (type === 'potion') {
        updatedPotions += 1;
      } else if (type === 'freeze') {
        updatedTimeFreezes += 1;
      }

      setTimeout(() => {
        playAudioPreset('achievement');
      }, 5);

      return {
        ...prev,
        coins: prev.coins - price,
        unlockedCosmetics: updatedUnlocked,
        potions: updatedPotions,
        timeFreezes: updatedTimeFreezes
      };
    });

    return true;
  };

  const equipCosmetic = (id: string | null) => {
    if (!currentUser) return;
    setState(prev => {
      if (id !== null && !prev.unlockedCosmetics.includes(id)) return prev;
      setTimeout(() => {
        playAudioPreset('click');
      }, 5);
      return {
        ...prev,
        equippedCosmetic: id
      };
    });
  };

  const usePotion = (): boolean => {
    if (!currentUser || state.potions <= 0) return false;
    setState(prev => ({ ...prev, potions: prev.potions - 1 }));
    playAudioPreset('heal');
    return true;
  };

  const useTimeFreeze = (): boolean => {
    if (!currentUser || state.timeFreezes <= 0) return false;
    setState(prev => ({ ...prev, timeFreezes: prev.timeFreezes - 1 }));
    playAudioPreset('freeze');
    return true;
  };

  // Chapter & flashcards functions
  const completeChapter = (chapterId: number) => {
    if (!currentUser) return;
    setState((prev) => {
      if (prev.completedChapters.includes(chapterId)) return prev;
      
      // Award +40 XP and +30 Coins
      setTimeout(() => {
        addXp(40);
        addCoins(30);
        playAudioPreset('achievement');
      }, 5);

      return {
        ...prev,
        completedChapters: [...prev.completedChapters, chapterId]
      };
    });
  };

  const toggleWordStatus = (wordId: string, status: 'memorized' | 'difficult' | 'normal') => {
    if (!currentUser) return;
    setState((prev) => {
      let updatedMemorized = [...prev.memorizedWords];
      let updatedDifficult = [...prev.difficultWords];

      // Remove from all first
      updatedMemorized = updatedMemorized.filter(id => id !== wordId);
      updatedDifficult = updatedDifficult.filter(id => id !== wordId);

      if (status === 'memorized') {
        updatedMemorized.push(wordId);
        // Award +5 XP and +3 Coins for newly memorized words
        setTimeout(() => {
          addXp(5);
          addCoins(3);
          playAudioPreset('correct');
        }, 5);
      } else if (status === 'difficult') {
        updatedDifficult.push(wordId);
        setTimeout(() => {
          playAudioPreset('click');
        }, 5);
      } else {
        setTimeout(() => {
          playAudioPreset('click');
        }, 5);
      }

      return {
        ...prev,
        memorizedWords: updatedMemorized,
        difficultWords: updatedDifficult
      };
    });
  };

  const toggleKanjiMastery = (kanjiId: string) => {
    if (!currentUser) return;
    setState((prev) => {
      let updatedMastered = [...(prev.masteredKanji || [])];
      const isCurrentlyMastered = updatedMastered.includes(kanjiId);

      if (isCurrentlyMastered) {
        updatedMastered = updatedMastered.filter(id => id !== kanjiId);
        setTimeout(() => {
          playAudioPreset('click');
        }, 5);
      } else {
        updatedMastered.push(kanjiId);
        // Award +10 XP and +5 Coins for newly mastered kanji!
        setTimeout(() => {
          addXp(10);
          addCoins(5);
          playAudioPreset('correct');
        }, 5);
      }

      return {
        ...prev,
        masteredKanji: updatedMastered
      };
    });
  };

  // AUTHENTICATION CORE
  const registerUser = (username: string, password: string) => {
    const rawUsers = localStorage.getItem('nihonquest_users');
    let usersList = [];
    if (rawUsers) {
      try {
        usersList = JSON.parse(rawUsers);
      } catch (e) {
        usersList = [];
      }
    }

    const normalizedUsername = username.trim().toLowerCase();
    const userExists = usersList.some((u: any) => u.username.toLowerCase() === normalizedUsername);

    if (userExists) {
      playAudioPreset('wrong');
      return { success: false, message: 'Nama pengguna sudah terdaftar! Gunakan nama lain.' };
    }

    usersList.push({ username: username.trim(), password });
    localStorage.setItem('nihonquest_users', JSON.stringify(usersList));
    
    playAudioPreset('achievement');
    setCurrentUser(username.trim());
    localStorage.setItem('nihonquest_active_user', username.trim());
    
    return { success: true, message: 'Akun berhasil didaftarkan!' };
  };

  const loginUser = (username: string, password: string) => {
    const rawUsers = localStorage.getItem('nihonquest_users');
    let usersList = [];
    if (rawUsers) {
      try {
        usersList = JSON.parse(rawUsers);
      } catch (e) {
        usersList = [];
      }
    }

    const normalizedUsername = username.trim().toLowerCase();
    const foundUser = usersList.find((u: any) => u.username.toLowerCase() === normalizedUsername);

    if (!foundUser) {
      playAudioPreset('wrong');
      return { success: false, message: 'Nama pengguna tidak ditemukan!' };
    }

    if (foundUser.password !== password) {
      playAudioPreset('wrong');
      return { success: false, message: 'Kata sandi salah! Coba koreksi kembali.' };
    }

    playAudioPreset('correct');
    setCurrentUser(foundUser.username);
    localStorage.setItem('nihonquest_active_user', foundUser.username);
    
    return { success: true, message: 'Berhasil masuk!' };
  };

  const logoutUser = () => {
    playAudioPreset('click');
    setCurrentUser(null);
    localStorage.removeItem('nihonquest_active_user');
    setState(DEFAULT_STATE);
  };

  // Sound Engine
  const playAudioPreset = (type: 'correct' | 'wrong' | 'levelUp' | 'achievement' | 'click' | 'slash' | 'heal' | 'freeze') => {
    if (!state.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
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
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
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
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'levelUp') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(554, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.2);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.65);
        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      } else if (type === 'achievement') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(698.46, ctx.currentTime + 0.16);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.24);
        osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.32);
        osc.frequency.setValueAtTime(987.77, ctx.currentTime + 0.4);
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.48);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      } else if (type === 'slash') {
        const bufferSize = ctx.sampleRate * 0.25;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.25);
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.25, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        noise.start();
        noise.stop(ctx.currentTime + 0.25);
      } else if (type === 'heal') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(329.63, ctx.currentTime);
        osc.frequency.setValueAtTime(392.00, ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(493.88, ctx.currentTime + 0.16);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.24);
        osc.frequency.setValueAtTime(987.77, ctx.currentTime + 0.32);
        osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } else if (type === 'freeze') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      }
    } catch (e) {
      console.warn("Web Audio API warning:", e);
    }
  };

  return (
    <GameContext.Provider
      value={{
        ...state,
        currentUser,
        addXp,
        unlockAchievement,
        updateStreak,
        setActiveMode,
        setSoundOn,
        setBgMusicOn,
        resetGame,
        getXpForNextLevel,
        addCoins,
        buyItem,
        equipCosmetic,
        usePotion,
        useTimeFreeze,
        playAudio: playAudioPreset,
        // Authentication methods
        loginUser,
        registerUser,
        logoutUser,
        // Chapters & flashcards
        completeChapter,
        toggleWordStatus,
        toggleKanjiMastery
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};
