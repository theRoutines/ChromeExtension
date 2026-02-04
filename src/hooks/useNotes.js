import { useState, useEffect, useCallback, useMemo } from 'react';
import { storage } from '../utils/storage';

export const useNotes = () => {
  const [notes, setNotes] = useState(() => storage.getNotes());
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    storage.saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((text) => {
    if (!text.trim()) return;
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      pinned: false,
    };
    setNotes(prev => [newNote, ...prev]);
  }, []);

  const updateNote = useCallback((id, updates) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ));
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }, []);

  const togglePin = useCallback((id) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  }, []);

  const filteredNotes = useMemo(() => {
    const term = searchTerm.toLowerCase();
    const filtered = notes.filter(note => 
      note.text.toLowerCase().includes(term)
    );
    
    // Sort pinned notes to the top
    return [...filtered].sort((a, b) => {
      if (a.pinned === b.pinned) return b.id - a.id; // Newest first
      return a.pinned ? -1 : 1;
    });
  }, [notes, searchTerm]);

  return {
    notes: filteredNotes,
    searchTerm,
    setSearchTerm,
    addNote,
    updateNote,
    deleteNote,
    togglePin
  };
};
