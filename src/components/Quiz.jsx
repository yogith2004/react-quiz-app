import { useState, useEffect } from 'react';
import Question from './Question';
import Timer from './Timer';
import { saveQuizState } from '../utils/storage';

function Quiz({ userName, userAvatar, questions, initialState, onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(initialState?.currentIndex || 0);
  const [userAnswers, setUserAnswers] = useState(initialState?.userAnswers || []);
  const [timeRemaining, setTimeRemaining] = useState(initialState?.timeRemaining || 300);
  const [isAnswered, setIsAnswered] = useState(false);

  console.log('Quiz component state:', { 
    currentIndex, 
    questionsLength: questions.length,
    currentQuestion: questions[currentIndex] 
  });

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  useEffect(() => {
    const state = {
      userName,
      userAvatar,
      questions,
      currentIndex,
      userAnswers,
      timeRemaining,
    };
    saveQuizState(state);
  }, [userName, userAvatar, questions, currentIndex, userAnswers, timeRemaining]);

  useEffect(() => {
    if (timeRemaining <= 0) {
      handleTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  const handleAnswer = (selectedAnswer) => {
    setIsAnswered(true);

    const newAnswers = [...userAnswers];
    newAnswers[currentIndex] = {
      question: currentQuestion.question,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer,
    };
    setUserAnswers(newAnswers);

    console.log('Answer:', { selectedAnswer, correctAnswer: currentQuestion.correctAnswer });

    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsAnswered(false);
      } else {
        finishQuiz(newAnswers);
      }
    }, 800);
  };

  const handleTimeUp = () => {
    console.log('Time is up!');
    finishQuiz(userAnswers);
  };

  const finishQuiz = (answers) => {
    const correctCount = answers.filter((a) => a && a.isCorrect).length;
    const incorrectCount = answers.filter((a) => a && !a.isCorrect).length;
    const answeredCount = answers.filter((a) => a !== undefined).length;

    onFinish({
      correct: correctCount,
      incorrect: incorrectCount,
      answered: answeredCount,
      total: totalQuestions,
      answers: answers,
    });
  };

  const answeredCount = userAnswers.filter((a) => a !== undefined).length;

  if (!currentQuestion) {
    return (
      <div className="loading-container">
        <p>Error: No question available</p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="user-info">
          <span className="user-avatar">{userAvatar}</span>
          <span className="user-name">Hi, {userName}!</span>
        </div>

        <Timer duration={timeRemaining} onTimeUp={handleTimeUp} />

        <div className="progress-info">
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{
                width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
              }}
            ></div>
          </div>
          <div className="progress-text">
            <span>
              📝 Dijawab: {answeredCount} / {totalQuestions}
            </span>
          </div>
        </div>
      </div>

      <Question
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={totalQuestions}
        onAnswer={handleAnswer}
        isAnswered={isAnswered}
      />
    </div>
  );
}

export default Quiz;