import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import './AuthPage.css';

export const AuthPage: React.FC = () => {
  const { loginUser, registerUser } = useGame();
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setErrorMsg('Nama pengguna dan kata sandi wajib diisi!');
      return;
    }

    if (trimmedUser.length < 3) {
      setErrorMsg('Nama pengguna minimal 3 karakter!');
      return;
    }

    if (password.length < 4) {
      setErrorMsg('Kata sandi minimal 4 karakter!');
      return;
    }

    if (isSignUp) {
      const res = registerUser(trimmedUser, password);
      if (!res.success) {
        setErrorMsg(res.message);
      }
    } else {
      const res = loginUser(trimmedUser, password);
      if (!res.success) {
        setErrorMsg(res.message);
      }
    }
  };

  const handleToggleMode = () => {
    setIsSignUp(!isSignUp);
    setUsername('');
    setPassword('');
    setErrorMsg(null);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Welcome Mascot Header */}
        <header className="auth-header">
          <img 
            className="auth-mascot" 
            src="/mascot.png" 
            alt="Cyber Kitsune Welcome Gate"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Nihon';
            }}
          />
          <h1 className="auth-title">NihonQuest Portal</h1>
          <p className="auth-subtitle">
            {isSignUp 
              ? 'Daftarkan akun belajarmu untuk memulai petualangan N5' 
              : 'Masuk kembali untuk melanjutkan petualangan belajar Jepangmu'
            }
          </p>
        </header>

        {/* Error Alert Display */}
        {errorMsg && (
          <div className="auth-alert">
            <strong>⚠️ ERROR:</strong> {errorMsg}
          </div>
        )}

        {/* Auth form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="auth-username">NAMA PENGGUNA (USERNAME):</label>
            <input
              id="auth-username"
              className="input-premium"
              type="text"
              placeholder="Masukkan nama pengguna..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={20}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '0.5rem' }}>
            <label className="form-label" htmlFor="auth-password">KATA SANDI (PASSWORD):</label>
            <input
              id="auth-password"
              className="input-premium"
              type="password"
              placeholder="Masukkan kata sandi..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={25}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-premium btn-primary"
            style={{ width: '100%', padding: '1rem', marginTop: '0.5rem', background: isSignUp ? 'var(--color-primary)' : 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', color: 'var(--bg-primary)' }}
          >
            <strong>{isSignUp ? 'DAFTAR AKUN BARU 🚀' : 'MASUK KE GAME 🛡️'}</strong>
          </button>
        </form>

        {/* Switch Login/SignUp links */}
        <div className="auth-toggle-tip">
          {isSignUp ? 'Sudah memiliki akun?' : 'Baru pertama kali berkunjung?'}{' '}
          <span 
            className="auth-toggle-link"
            onClick={handleToggleMode}
          >
            {isSignUp ? 'Masuk Sesi' : 'Daftar Baru'}
          </span>
        </div>
      </div>
    </div>
  );
};
export default AuthPage;
