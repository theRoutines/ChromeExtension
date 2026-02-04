import React from 'react';
import { useNotes } from './hooks/useNotes';
import NoteEditor from './components/NoteEditor';
import NotesList from './components/NotesList';
import { Plus, MoreHorizontal, X } from 'lucide-react';

function App() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    togglePin
  } = useNotes();

  return (
    <div className="flex flex-col min-h-[550px] bg-slate-800 text-white selection:bg-brand-yellow/30">
      {/* Sticky Note Header */}
      <header className="sticky top-0 z-50 px-4 py-2 bg-brand-yellow flex items-center justify-between text-slate-900 shadow-md">
        <button 
          onClick={() => document.querySelector('textarea')?.focus()}
          className="p-1 hover:bg-black/10 rounded transition-colors"
        >
          <Plus className="h-6 w-6" />
        </button>
        
        <div className="flex items-center gap-3">
          <button className="p-1 hover:bg-black/10 rounded transition-colors">
            <MoreHorizontal className="h-6 w-6" />
          </button>
          <button 
            onClick={() => window.close()}
            className="p-1 hover:bg-black/10 rounded transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Large Writing Area */}
        <div className="p-4 border-b border-white/5 bg-slate-850/50">
          <NoteEditor onAdd={addNote} />
        </div>
        
        {/* Scrollable Notes List */}
        <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-noir">
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
              Recent Sticky Notes
            </h2>
            <span className="text-[10px] font-black text-brand-yellow/50 uppercase">
              {notes.length} saved
            </span>
          </div>
          
          <NotesList
            notes={notes}
            onUpdate={updateNote}
            onDelete={deleteNote}
            onTogglePin={togglePin}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
