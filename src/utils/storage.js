const STORAGE_KEY = 'quiz_app_session';

export const saveQuizState = (state) => {
  try {
    const dataToSave = {
      ...state,
      userAvatar: state.userAvatar || '👤',
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadQuizState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const data = JSON.parse(saved);
    
    const hoursPassed = (Date.now() - data.timestamp) / (1000 * 60 * 60);
    if (hoursPassed > 24) {
      clearQuizState();
      return null;
    }

    if (!data.userAvatar) {
      data.userAvatar = '👤';
    }

    return data;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};

export const clearQuizState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};