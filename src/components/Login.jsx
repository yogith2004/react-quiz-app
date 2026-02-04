import { useState } from 'react';

const AVATARS = ['👤', '👨', '👩', '🧑', '👨‍💻', '👩‍💻', '🎓', '🚀'];

function Login({ onLogin }) {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('👤');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      setError('Nama tidak boleh kosong');
      return;
    }

    if (trimmedName.length < 3) {
      setError('Nama minimal 3 karakter');
      return;
    }

    setError('');
    onLogin(trimmedName, selectedAvatar);
  };

  const handleChange = (e) => {
    setName(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🎯 Quiz App</h1>
        <p className="login-subtitle">
          Uji pengetahuan kamu dengan 10 pertanyaan menarik!
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Pilih Avatar</label>
            <div className="avatar-grid">
              {AVATARS.map((avatar, index) => (
                <button
                  key={index}
                  type="button"
                  className={`avatar-btn ${selectedAvatar === avatar ? 'active' : ''}`}
                  onClick={() => setSelectedAvatar(avatar)}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Masukkan nama kamu..."
              value={name}
              onChange={handleChange}
              className={error ? 'input-error' : ''}
              autoFocus
              maxLength={50}
            />
            {error && <p className="error-message">{error}</p>}
          </div>

          <button type="submit" className="btn-primary">
            Mulai Quiz
          </button>
        </form>

        <div className="login-info">
          <p>⏱️ Waktu: 5 menit</p>
          <p>📝 Jumlah soal: 10</p>
        </div>
      </div>
    </div>
  );
}

export default Login;