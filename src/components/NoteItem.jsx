import React, { useState } from 'react';
import { Pin, Trash2, Edit2, Clock } from 'lucide-react';
import NoteEditor from './NoteEditor';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const NoteItem = ({ note, onUpdate, onDelete, onTogglePin }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (newText) => {
    onUpdate(note.id, { text: newText });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="mb-6 animate-in slide-in-from-left duration-300">
        <div className="bg-slate-850 p-4 rounded-2xl border border-brand-yellow">
          <NoteEditor 
            initialValue={note.text} 
            onSave={handleSave} 
            autoFocus={true} 
          />
        </div>
      </div>
    );
  }

  // Split text into title (first line) and body (rest) for Sticky Note look
  const lines = note.text.split('\n');
  const title = lines[0];
  const body = lines.slice(1).join('\n');

  return (
    <div 
      className={twMerge(
        "group relative bg-slate-850/40 rounded-2xl p-5 mb-5 border border-white/5 transition-all duration-300 hover:bg-slate-850 hover:border-white/10 shadow-sm",
        note.pinned && "border-brand-yellow/40 bg-slate-850"
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start gap-4">
          <div 
            className="flex-1 cursor-text"
            onClick={() => setIsEditing(true)}
          >
            <h3 className="text-white font-black text-sm uppercase tracking-tight break-words">
              {title}
            </h3>
            {body && (
              <p className="text-slate-400 text-xs mt-1.5 leading-relaxed break-words whitespace-pre-wrap">
                {body}
              </p>
            )}
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
             <button
              onClick={() => onTogglePin(note.id)}
              className={clsx(
                "p-2 rounded-xl transition-all",
                note.pinned ? "text-slate-900 bg-brand-yellow" : "text-slate-500 hover:text-brand-yellow hover:bg-slate-800"
              )}
            >
              <Pin className={clsx("h-4 w-4", note.pinned && "fill-current")} />
            </button>

            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-slate-500 hover:text-brand-yellow hover:bg-slate-800 rounded-xl transition-all"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            
            <button
              onClick={() => onDelete(note.id)}
              className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-900/20 rounded-xl transition-all"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-500 uppercase tracking-widest mt-2">
          <Clock className="h-3 w-3" />
          <span>{new Date(note.id).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;
