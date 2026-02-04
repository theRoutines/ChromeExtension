import React from 'react';
import NoteItem from './NoteItem';

const NotesList = ({ notes, onUpdate, onDelete, onTogglePin }) => {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
        <p className="text-sm">No notes found</p>
        <p className="text-xs mt-1">Start by adding one above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {notes.map(note => (
        <NoteItem
          key={note.id}
          note={note}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  );
};

export default NotesList;
