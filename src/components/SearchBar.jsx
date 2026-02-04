import React from 'react';
import { Search, X, Slash } from 'lucide-react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-slate-500 group-focus-within:text-brand-yellow transition-colors duration-300" />
      </div>
      <input
        type="text"
        className="block w-full pl-11 pr-11 py-3.5 bg-slate-950/50 border border-slate-700/50 rounded-2xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow/20 transition-all duration-300 shadow-inner"
        placeholder="Filter entries..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center gap-2">
        {value && (
          <button
            onClick={() => onChange('')}
            className="p-1 text-slate-500 hover:text-brand-yellow hover:bg-slate-800 rounded-lg transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {!value && (
          <div className="text-[10px] font-black text-slate-700 border border-slate-700 px-1.5 py-0.5 rounded-md">
            CMD+F
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
