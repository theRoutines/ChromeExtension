const STORAGE_KEY = 'chrome_notes_app_data';

export const storage = {
  getNotes: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to parse notes from localStorage:', error);
      return [];
    }
  },
  
  saveNotes: (notes) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes to localStorage:', error);
    }
  }
};
