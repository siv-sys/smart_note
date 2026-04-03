import React, { useState, useEffect } from 'react';
import { ChevronRight, Share2, Save, Printer, MoreVertical, PlayCircle, Edit3, Folder, Plus, Check, X, ArrowLeft, FilePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { wordService, Word } from '../services/wordService';

interface FolderViewProps {
  onBack?: () => void;
}

export default function FolderView({ onBack }: FolderViewProps) {
  const [subfolders, setSubfolders] = useState(['Unit 1: Cells', 'Unit 2: Genetics', 'Unit 3: Ecology']);
  const [isAddingSubfolder, setIsAddingSubfolder] = useState(false);
  const [newSubfolderName, setNewSubfolderName] = useState('');
  const [words, setWords] = useState<Word[]>([]);

  useEffect(() => {
    setWords(wordService.getBiologyWords());
  }, []);

  const handleAddSubfolder = () => {
    if (newSubfolderName.trim()) {
      setSubfolders([...subfolders, newSubfolderName.trim()]);
      setNewSubfolderName('');
      setIsAddingSubfolder(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <div className="flex justify-between items-start mb-10">
        <div className="max-w-2xl">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-primary text-[10px] font-bold tracking-widest mb-4 uppercase hover:gap-3 transition-all"
          >
            <ArrowLeft size={12} />
            Back to Collections
          </button>
          <div className="flex items-center gap-2 text-on-surface-variant text-[10px] font-bold tracking-widest mb-2 uppercase">
            <span>LIBRARY</span>
            <ChevronRight size={10} />
            <span>BIOLOGY</span>
            <ChevronRight size={10} />
            <span className="text-primary">UNIT 1</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-on-surface mb-2">Subject: Biology, Unit 1, Session 1</h2>
          <p className="text-on-surface-variant text-lg">
            Cell Structure & Molecular Function. A curated repository of essential biological terminology for first-year medical candidates.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold transition-transform hover:scale-105 editorial-shadow">
            <FilePlus size={18} />
            Quick Add Word
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-highest text-on-secondary-container text-sm font-semibold transition-transform hover:scale-105 editorial-shadow">
            <Share2 size={18} />
            Invite Friends
          </button>
          <div className="flex bg-surface-container-high rounded-full p-1">
            <button className="p-2 hover:bg-surface-container-lowest rounded-full transition-colors"><Save size={18} /></button>
            <button className="p-2 hover:bg-surface-container-lowest rounded-full transition-colors"><Printer size={18} /></button>
            <button className="p-2 hover:bg-surface-container-lowest rounded-full transition-colors"><MoreVertical size={18} /></button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        <div className="col-span-3 space-y-4">
          <div className="bg-surface-container-low p-6 rounded-xl editorial-shadow">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Hierarchy</h3>
              <button 
                onClick={() => setIsAddingSubfolder(true)}
                className="text-primary hover:bg-primary/10 p-1 rounded-md transition-colors"
                title="Add Subfolder"
              >
                <Plus size={14} />
              </button>
            </div>
            <div className="space-y-3">
              <details className="group" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-semibold text-on-surface">
                  <div className="flex items-center gap-2">
                    <Folder size={16} className="text-primary" />
                    Biology
                  </div>
                  <ChevronRight size={14} className="transition-transform group-open:rotate-90" />
                </summary>
                <div className="ml-6 mt-3 space-y-2 border-l-2 border-surface-container-high pl-4">
                  {subfolders.map((folder, idx) => (
                    <p 
                      key={idx} 
                      className={`text-xs ${idx === 0 ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary cursor-pointer transition-colors'}`}
                    >
                      {folder}
                    </p>
                  ))}
                  
                  <AnimatePresence>
                    {isAddingSubfolder && (
                      <motion.div 
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="flex items-center gap-1 mt-2"
                      >
                        <input 
                          autoFocus
                          type="text"
                          value={newSubfolderName}
                          onChange={(e) => setNewSubfolderName(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddSubfolder()}
                          placeholder="Folder name..."
                          className="bg-surface-container-highest border-none rounded px-2 py-1 text-[10px] w-full focus:ring-1 ring-primary"
                        />
                        <button onClick={handleAddSubfolder} className="text-green-600 hover:bg-green-50 p-0.5 rounded">
                          <Check size={12} />
                        </button>
                        <button onClick={() => setIsAddingSubfolder(false)} className="text-error hover:bg-error/5 p-0.5 rounded">
                          <X size={12} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </details>
              <div className="flex items-center gap-2 text-sm font-medium text-on-surface opacity-60">
                <Folder size={16} />
                Chemistry
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-on-surface opacity-60">
                <Folder size={16} />
                Physics
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-xl editorial-shadow">
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Access</h3>
            <div className="flex -space-x-3 overflow-hidden mb-4">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  alt={`User ${i}`} 
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-white bg-primary text-[10px] font-bold text-white">+12</div>
            </div>
            <button className="w-full text-xs font-bold text-primary py-2 px-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
              Manage Permissions
            </button>
          </div>
        </div>

        <div className="col-span-9 space-y-6">
          {words.map((word) => (
            <div 
              key={word.term} 
              className={`bg-surface-container-lowest p-8 rounded-xl shadow-sm border-l-4 ${word.color} group transition-all hover:shadow-md editorial-shadow`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-2xl font-bold tracking-tight text-on-surface group-hover:text-primary transition-colors">
                    {word.term}
                  </h4>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">
                    {word.pos}
                  </p>
                </div>
                <div className="flex gap-2">
                  {word.tags.map(tag => (
                    <span key={tag} className={`px-3 py-1 rounded-lg text-[10px] font-bold tracking-wide ${
                      tag.includes('CORE') ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-on-surface text-base leading-relaxed mb-6">
                {word.definition}
              </p>
              <div className="flex gap-3">
                <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                  <PlayCircle size={14} />
                  Pronunciation
                </button>
                <button className="text-xs font-bold text-on-surface-variant flex items-center gap-1 hover:underline">
                  <Edit3 size={14} />
                  Add Note
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
