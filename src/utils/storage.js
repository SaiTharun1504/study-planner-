export const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Storage save failed', error);
  }
};

export const getUserKey = (email) => `studyPlanner_tasks_${email}`;
export const getUsersKey = () => 'studyPlanner_users';
export const getAuthKey = () => 'studyPlanner_auth';
