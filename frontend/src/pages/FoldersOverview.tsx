import React from 'react';
import { 
  Folder, 
  MoreVertical, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  Layers, 
  ChevronRight,
  Share2,
  FilePlus
} from 'lucide-react';
import { motion } from 'motion/react';

interface FoldersOverviewProps {
  onSelectFolder: (folderId: string) => void;
}

export default function FoldersOverview({ onSelectFolder }: FoldersOverviewProps) {
  const folders = [
    { 
      id: 'biology', 
      name: 'Biology', 
      units: 3, 
      words: 142, 
      lastModified: '2h ago', 
      color: 'bg-primary',
      description: 'Cell Structure & Molecular Function. A curated repository of essential biological terminology.'
    },
    { 
      id: 'philology', 
      name: 'Philology', 
      units: 2, 
      words: 84, 
      lastModified: 'Yesterday', 
      color: 'bg-secondary',
      description: 'The study of language in oral and written historical sources.'
    },
    { 
      id: 'philosophy', 
      name: 'Philosophy', 
      units: 5, 
      words: 210, 
      lastModified: '3 days ago', 
      color: 'bg-tertiary',
      description: 'The study of the fundamental nature of knowledge, reality, and existence.'
    },
    { 
      id: 'rhetoric', 
      name: 'Rhetoric', 
      units: 4, 
      words: 112, 
      lastModified: '1 week ago', 
      color: 'bg-error',
      description: 'The art of effective or persuasive speaking or writing.'
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-10 space-y-10"
    >
      <section className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-on-surface">Archive Folders</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
            Manage your curated collections. Organize lexemes by subject, unit, or custom taxonomy 
            to streamline your mastery journey.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-sm editorial-shadow hover:bg-primary-dim transition-colors">
          <Plus size={18} />
          Create New Collection
        </button>
      </section>

      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search collections..." 
              className="w-full bg-surface-container-low border-none rounded-lg py-2 pl-10 pr-4 text-xs focus:ring-1 ring-primary transition-all"
            />
          </div>
          <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant transition-colors">
            <Filter size={18} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant">
          <Clock size={14} />
          Recently Modified
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {folders.map((folder) => (
          <motion.div 
            key={folder.id}
            whileHover={{ y: -4 }}
            className="bg-surface-container-lowest rounded-xl p-6 editorial-shadow border border-outline-variant/10 group cursor-pointer flex flex-col h-full"
            onClick={() => onSelectFolder(folder.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-xl ${folder.color} flex items-center justify-center text-white editorial-shadow`}>
                <Folder size={24} />
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // In a real app, this would open the AddWord view with this folder pre-selected
                  }}
                  className="p-1.5 hover:bg-surface-container rounded-md text-primary transition-colors"
                  title="Quick Add Word"
                >
                  <FilePlus size={18} />
                </button>
                <button className="p-1.5 hover:bg-surface-container rounded-md text-on-surface-variant transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 space-y-2">
              <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                {folder.name}
              </h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                {folder.description}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <Layers size={14} className="text-on-surface-variant" />
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">{folder.units} Units</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpenText size={14} className="text-on-surface-variant" />
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">{folder.words} Words</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary group-hover:gap-2 transition-all">
                Open <ChevronRight size={12} />
              </div>
            </div>
          </motion.div>
        ))}

        <button className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-xl p-6 flex flex-col items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-all group">
          <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-all">
            <Plus size={24} />
          </div>
          <span className="text-sm font-bold">Add New Subject</span>
        </button>
      </div>

      <section className="bg-surface-container-low p-8 rounded-xl space-y-6">
        <div className="flex justify-between items-center">
          <h4 className="text-xl font-bold tracking-tight">Recent Activity</h4>
          <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
            View All Activity <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { action: 'Updated Unit 1: Cells', folder: 'Biology', time: '2h ago' },
            { action: 'Created Unit 2: Semantics', folder: 'Philology', time: 'Yesterday' },
            { action: 'Added 12 new lexemes', folder: 'Philosophy', time: '2 days ago' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl editorial-shadow border border-outline-variant/5">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-primary/5 text-primary flex items-center justify-center">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{activity.action}</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase">{activity.folder}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase">{activity.time}</span>
                <button className="p-1 hover:bg-surface-container rounded-md text-on-surface-variant">
                  <Share2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

import { BookOpenText } from 'lucide-react';
