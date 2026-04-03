import React, { useState } from 'react';
import { 
  BookOpen, 
  FolderOpen, 
  BarChart2, 
  ShieldCheck, 
  Plus, 
  GraduationCap,
  Check,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const [units, setUnits] = useState(['Unit 01: Etymology', 'Unit 02: Semantics']);
  const [isAddingUnit, setIsAddingUnit] = useState(false);
  const [newUnitName, setNewUnitName] = useState('');

  const handleAddUnit = () => {
    if (newUnitName.trim()) {
      setUnits([...units, newUnitName.trim()]);
      setNewUnitName('');
      setIsAddingUnit(false);
    }
  };

  const navItems = [
    { id: 'archive', label: 'Curated Archive', icon: BookOpen },
    { id: 'folders', label: 'Folders', icon: FolderOpen },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low flex flex-col z-40">
      <div className="px-6 py-8">
        <h1 className="text-lg font-bold text-primary">The Intellectual Ledger</h1>
        <p className="text-[10px] text-on-surface-variant/70 mt-1 uppercase tracking-widest font-bold">
          Linguistic Mastery
        </p>
      </div>

      <nav className="flex-1 flex flex-col mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (currentView === 'folder' && item.id === 'folders');
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3 py-3 px-4 transition-all duration-200 relative group ${
                isActive 
                  ? 'text-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                />
              )}
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-sm font-medium ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}

        <div className="mt-8 px-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
              Structure
            </p>
            <button 
              onClick={() => setIsAddingUnit(true)}
              className="p-1 hover:bg-surface-container rounded-md text-primary transition-colors"
              title="Quick Create Unit"
            >
              <Plus size={12} />
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                <GraduationCap size={14} />
                Subject: Philology
              </div>
              <div className="pl-4 space-y-2 border-l border-outline-variant/30 ml-1.5">
                {units.map((unit, index) => (
                  <button 
                    key={index}
                    onClick={() => onViewChange('folder')}
                    className="text-[11px] text-on-surface-variant hover:text-primary cursor-pointer transition-colors block text-left w-full truncate"
                  >
                    {unit}
                  </button>
                ))}

                <AnimatePresence>
                  {isAddingUnit && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex items-center gap-1 mt-1"
                    >
                      <input 
                        autoFocus
                        type="text"
                        value={newUnitName}
                        onChange={(e) => setNewUnitName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddUnit()}
                        placeholder="Unit Name..."
                        className="bg-white border border-primary/30 rounded px-2 py-1 text-[10px] w-full focus:outline-none focus:ring-1 ring-primary"
                      />
                      <button onClick={handleAddUnit} className="text-green-600 hover:bg-green-50 p-0.5 rounded">
                        <Check size={12} />
                      </button>
                      <button onClick={() => setIsAddingUnit(false)} className="text-red-600 hover:bg-red-50 p-0.5 rounded">
                        <X size={12} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="p-6">
        <button 
          onClick={() => onViewChange('add')}
          className="w-full py-3 px-4 signature-gradient text-white rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
        >
          <Plus size={16} />
          Add New Word
        </button>
      </div>

      <div className="mt-auto p-6 flex items-center gap-3 border-t border-outline-variant/10">
        <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 border-white editorial-shadow">
          <img 
            src="https://picsum.photos/seed/archivist/100/100" 
            alt="Admin User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold">Admin User</span>
          <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
            Mastery Level 4
          </span>
        </div>
      </div>
    </aside>
  );
}
