import React from 'react';
import { Search, Bell, Moon, Settings } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="sticky top-0 z-30 flex justify-between items-center h-16 px-8 bg-white/80 backdrop-blur-md border-b border-slate-200/50 font-sans text-sm font-medium">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full focus-within:ring-1 ring-primary transition-all rounded-lg overflow-hidden bg-surface-container-low px-3 py-1.5 flex items-center gap-2 group">
          <Search size={18} className="text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search curated archive..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full p-0 placeholder:text-on-surface-variant/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-8 px-8">
        <button className="text-primary font-bold border-b-2 border-primary py-5">Glossary</button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">Library</button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">Assessments</button>
      </div>

      <div className="flex items-center gap-5">
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container transition-all">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container transition-all">
          <Moon size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container transition-all">
          <Settings size={20} />
        </button>
        <div className="h-8 w-8 rounded-full overflow-hidden bg-surface-container-highest border-2 border-white ring-1 ring-slate-200 editorial-shadow">
          <img 
            src="https://picsum.photos/seed/archivist/100/100" 
            alt="Admin User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
