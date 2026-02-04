function Result({ userName, userAvatar, result, onRestart }) {
  const { correct, incorrect, answered, total } = result;
  const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;

  const getGrade = () => {
    if (percentage >= 80) return { emoji: '🏆', text: 'Luar Biasa!', color: '#27ae60' };
    if (percentage >= 60) return { emoji: '🎉', text: 'Bagus!', color: '#3498db' };
    if (percentage >= 40) return { emoji: '👍', text: 'Cukup Baik', color: '#f39c12' };
    return { emoji: '💪', text: 'Terus Belajar!', color: '#e74c3c' };
  };

  const grade = getGrade();

  return (
    <div className="result-container">
      <div className="result-card">
        <div className="result-header">
          <h1>Quiz Selesai!</h1>
          <div className="result-user">
            <span className="result-avatar">{userAvatar}</span>
            <p className="result-username">{userName}</p>
          </div>
        </div>

        <div className="result-grade" style={{ color: grade.color }}>
          <div className="grade-emoji">{grade.emoji}</div>
          <div className="grade-text">{grade.text}</div>
          <div className="grade-percentage">{percentage}%</div>
        </div>

        <div className="result-summary">
          <div className="summary-item correct">
            <div className="summary-icon">✅</div>
            <div className="summary-label">Benar</div>
            <div className="summary-value">{correct}</div>
          </div>

          <div className="summary-item incorrect">
            <div className="summary-icon">❌</div>
            <div className="summary-label">Salah</div>
            <div className="summary-value">{incorrect}</div>
          </div>

          <div className="summary-item answered">
            <div className="summary-icon">📝</div>
            <div className="summary-label">Dijawab</div>
            <div className="summary-value">
              {answered}/{total}
            </div>
          </div>
        </div>

        <button className="btn-restart" onClick={onRestart}>
          🔄 Mulai Quiz Baru
        </button>

        <div className="result-footer">
          <p>Terima kasih sudah mengikuti quiz!</p>
        </div>
      </div>
    </div>
  );
}

export default Result;