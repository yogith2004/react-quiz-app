import { useState, useEffect } from 'react';
import Login from './components/Login';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { fetchQuestions } from './utils/api';
import { loadQuizState, clearQuizState } from './utils/storage';
import './App.css';

function App() {
  const [screen, setScreen] = useState('loading');
  const [userName, setUserName] = useState('');
  const [userAvatar, setUserAvatar] = useState('👤');
  const [questions, setQuestions] = useState([]);
  const [savedState, setSavedState] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const checkSavedState = async () => {
      const saved = loadQuizState();

      if (saved && saved.questions && saved.questions.length > 0) {
        console.log('📦 Resuming saved quiz state');
        setUserName(saved.userName);
        setUserAvatar(saved.userAvatar || '👤');
        setQuestions(saved.questions);
        setSavedState(saved);
        setScreen('quiz');
      } else {
        console.log('🆕 No saved state, showing login');
        setScreen('login');
      }
    };

    checkSavedState();
  }, []);

  const handleLogin = async (name, avatar) => {
    console.log('👤 User logged in:', name, avatar);
    setUserName(name);
    setUserAvatar(avatar);
    setScreen('loading');

    try {
      const fetchedQuestions = await fetchQuestions();
      console.log('📝 Questions fetched:', fetchedQuestions.length);

      if (fetchedQuestions.length === 0) {
        alert('Gagal memuat soal. Periksa koneksi internet dan coba lagi.');
        setScreen('login');
        return;
      }

      setQuestions(fetchedQuestions);
      setScreen('quiz');
      console.log('✅ Moving to quiz screen');
      
    } catch (error) {
      console.error('❌ Error in handleLogin:', error);
      alert('Terjadi kesalahan: ' + error.message);
      setScreen('login');
    }
  };

  const handleFinish = (quizResult) => {
    console.log('🏁 Quiz finished:', quizResult);
    setResult(quizResult);
    setScreen('result');
    clearQuizState();
  };

  const handleRestart = () => {
    console.log('🔄 Restarting quiz');
    setUserName('');
    setUserAvatar('👤');
    setQuestions([]);
    setSavedState(null);
    setResult(null);
    clearQuizState();
    setScreen('login');
  };

  if (screen === 'loading') {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Memuat soal...</p>
      </div>
    );
  }

  if (screen === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (screen === 'quiz' && questions.length > 0) {
    return (
      <Quiz
        userName={userName}
        userAvatar={userAvatar}
        questions={questions}
        initialState={savedState}
        onFinish={handleFinish}
      />
    );
  }

  if (screen === 'result' && result) {
    return (
      <Result 
        userName={userName} 
        userAvatar={userAvatar}
        result={result} 
        onRestart={handleRestart} 
      />
    );
  }

  return (
    <div className="loading-container">
      <p>Something went wrong...</p>
      <button onClick={() => setScreen('login')}>Back to Login</button>
    </div>
  );
}

export default App;