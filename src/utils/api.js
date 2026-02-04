const API_URL = 'https://opentdb.com/api.php?amount=10&type=multiple';

export const fetchQuestions = async () => {
  try {
    console.log('🔄 Fetching questions from API...');
    
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error('Gagal mengambil soal dari server');
    }
    
    const data = await response.json();
    console.log('✅ API Response:', data);
    
    if (data.response_code !== 0) {
      throw new Error('API Error Code: ' + data.response_code);
    }
    
    const formattedQuestions = data.results.map((q, index) => {
      const incorrectAnswers = q.incorrect_answers.map(decodeHTML);
      const correctAnswer = decodeHTML(q.correct_answer);
      const allAnswers = shuffleArray([correctAnswer, ...incorrectAnswers]);
      
      return {
        id: index,
        question: decodeHTML(q.question),
        correctAnswer: correctAnswer,
        answers: allAnswers,  // ← UBAH DARI allAnswers JADI answers
        category: decodeHTML(q.category),
        difficulty: q.difficulty
      };
    });
    
    console.log('✅ Formatted questions:', formattedQuestions);
    return formattedQuestions;
    
  } catch (error) {
    console.error('❌ Error fetching questions:', error);
    alert('Gagal memuat soal: ' + error.message);
    return [];
  }
};

const decodeHTML = (html) => {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
};

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};