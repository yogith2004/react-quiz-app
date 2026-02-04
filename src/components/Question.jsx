function Question({ question, questionNumber, totalQuestions, onAnswer, isAnswered }) {
  console.log('Question component rendered:', question);
  
  const handleAnswerClick = (answer) => {
    if (isAnswered) return;
    onAnswer(answer);
  };

  if (!question) {
    return <div className="question-container"><p>Loading question...</p></div>;
  }

  if (!question.answers || question.answers.length === 0) {
    return <div className="question-container"><p>No answers available...</p></div>;
  }

  return (
    <div className="question-container">
      <div className="question-header">
        <span className="question-number">
          Pertanyaan {questionNumber} dari {totalQuestions}
        </span>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="answers-grid">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            className={`answer-btn ${isAnswered ? 'disabled' : ''}`}
            onClick={() => handleAnswerClick(answer)}
            disabled={isAnswered}
          >
            <span className="answer-letter">
              {String.fromCharCode(65 + index)}.
            </span>
            <span className="answer-text">{answer}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;