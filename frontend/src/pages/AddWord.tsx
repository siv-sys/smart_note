import React, { useState } from 'react';
import { Folder, Mic, Bold, Italic, List, Link as LinkIcon, Quote } from 'lucide-react';
import { motion } from 'motion/react';

interface AddWordProps {
  onCancel: () => void;
}

export default function AddWord({ onCancel }: AddWordProps) {
  const [category, setCategory] = useState('N');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto py-12 px-8 relative"
    >
      <div className="mb-10">
        <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-2">
          <Folder size={14} />
          Advanced Rhetoric
        </div>
        <h2 className="text-4xl font-bold text-on-surface tracking-tight mb-2">Lexical Acquisition</h2>
        <p className="text-on-surface-variant text-lg">Documenting a new linguistic unit for the curated archive.</p>
      </div>

      <section className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-2">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.05em]">Primary Lexeme</label>
            <input 
              type="text" 
              placeholder="e.g., Ephemeral" 
              className="w-full bg-surface-container-highest border-none rounded-md py-4 px-6 text-xl font-medium focus:bg-surface-container-lowest focus:ring-0 border-b-2 border-transparent focus:border-primary transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.05em]">Category</label>
            <div className="flex gap-2">
              {['N', 'V', 'ADJ'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-1 py-4 rounded-lg text-sm font-bold border-none transition-all ${
                    category === cat 
                      ? 'bg-primary-container text-on-primary-container' 
                      : 'bg-surface-container-highest text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.05em]">Semantic Definition</label>
          <textarea 
            rows={3}
            placeholder="Enter the precise definition or contextual meaning..."
            className="w-full bg-surface-container-highest border-none rounded-md py-4 px-6 text-lg focus:bg-surface-container-lowest focus:ring-0 border-b-2 border-transparent focus:border-primary transition-all resize-none"
          />
        </div>

        <div className="bg-surface-container-low rounded-xl p-6 flex items-center justify-between editorial-shadow">
          <div className="flex items-center gap-4">
            <button className="w-12 h-12 flex items-center justify-center bg-primary rounded-full text-white editorial-shadow cursor-pointer hover:scale-105 transition-transform">
              <Mic size={20} />
            </button>
            <div>
              <p className="text-sm font-bold">Phonetic Capture</p>
              <p className="text-xs text-on-surface-variant">Record oral pronunciation for mastery</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {[4, 6, 3, 8, 5, 2, 4].map((h, i) => (
              <div key={i} className={`w-1 bg-primary/20 rounded-full`} style={{ height: `${h * 4}px` }} />
            ))}
            <span className="ml-4 text-xs font-mono text-on-surface-variant/60">0:00 / 0:03</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.05em]">Etymological & Contextual Notes</label>
          <div className="bg-surface-container-lowest rounded-xl editorial-shadow overflow-hidden border border-outline-variant/10">
            <div className="flex items-center gap-1 p-2 border-b border-surface-container">
              <button className="p-2 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors"><Bold size={18} /></button>
              <button className="p-2 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors"><Italic size={18} /></button>
              <button className="p-2 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors"><List size={18} /></button>
              <button className="p-2 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors"><LinkIcon size={18} /></button>
              <div className="w-px h-4 bg-outline-variant/30 mx-1" />
              <button className="p-2 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors"><Quote size={18} /></button>
            </div>
            <textarea 
              rows={6}
              placeholder="Document usage examples, synonyms, or historical roots..."
              className="w-full bg-transparent border-none py-4 px-6 text-base focus:ring-0 transition-all resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-4">
          <button 
            onClick={onCancel}
            className="px-8 py-3 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors"
          >
            Discard Draft
          </button>
          <button className="px-10 py-3 signature-gradient text-white rounded-full text-sm font-bold editorial-shadow hover:scale-[1.02] active:scale-[0.98] transition-all">
            Archive Entry
          </button>
        </div>
      </section>

      <div className="fixed top-20 right-20 -z-10 pointer-events-none opacity-5 select-none">
        <h1 className="text-[20rem] font-black leading-none tracking-tighter">ABC</h1>
      </div>
    </motion.div>
  );
}
