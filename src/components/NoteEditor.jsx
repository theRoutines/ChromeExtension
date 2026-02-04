import React, { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { clsx } from 'clsx';

const NoteEditor = ({ onAdd, initialValue = '', onSave, autoFocus = false }) => {
  const [text, setText] = useState(initialValue);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(text.length, text.length);
    }
  }, [autoFocus]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;
    
    if (onAdd) {
      onAdd(text);
      setText('');
    } else if (onSave) {
      onSave(text);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
    if (e.key === 'Escape' && onSave) {
      onSave(initialValue);
    }
  };

  return (
    <div className="w-full">
      <textarea
        ref={textareaRef}
        className="block w-full bg-transparent text-lg text-white placeholder-slate-500 focus:outline-none resize-none min-h-[150px] leading-relaxed font-medium"
        placeholder="Take a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      {text.trim() && (
        <div className="flex justify-end mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-4 py-2 bg-brand-yellow text-slate-900 text-xs font-black rounded-lg hover:bg-brand-yellow-dark transition-all shadow-lg"
          >
            {onSave ? 'UPDATE NOTE' : 'SAVE NOTE'}
            <Check className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
