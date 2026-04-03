import React, { useState, useEffect } from 'react';
import { Bookmark, ChevronRight, Brain, FolderHeart, BookOpenText } from 'lucide-react';
import { motion } from 'motion/react';
import { wordService, Word, ProgressItem } from '../services/wordService';

export default function Dashboard() {
  const [progressItems, setProgressItems] = useState<ProgressItem[]>([]);
  const [recentAcquisitions, setRecentAcquisitions] = useState<Word[]>([]);

  useEffect(() => {
    setProgressItems(wordService.getProgressItems());
    setRecentAcquisitions(wordService.getRecentAcquisitions());
  }, []);

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-10 space-y-10"
    >
      <section className="flex justify-between items-end">
        <div className="space-y-1">
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">Welcome back, Archivist.</h2>
          <p className="text-on-surface-variant text-lg max-w-lg">
            Your linguistic journey continues. 14 new words were added to your ledger since yesterday.
          </p>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl flex items-center gap-6 editorial-shadow ring-1 ring-black/5">
          <div className="text-right">
            <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Mastery Level</div>
            <div className="text-2xl font-bold text-primary">Advanced II</div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent flex items-center justify-center relative">
            <span className="text-[10px] font-bold">84%</span>
            <div className="absolute inset-0 rounded-full border-4 border-primary/10" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-5 bg-surface-container-lowest rounded-xl p-8 relative overflow-hidden group editorial-shadow">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <span className="px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold rounded-lg uppercase tracking-wider">
                Word of the Hour
              </span>
              <button className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors">
                <Bookmark size={20} />
              </button>
            </div>
            <h3 className="text-5xl font-bold text-on-surface mb-2 tracking-tight">Epistemic</h3>
            <p className="text-on-surface-variant italic mb-6">/ɛpɪˈstiːmɪk/</p>
            <p className="text-lg text-on-surface/90 leading-relaxed">
              Relating to knowledge or to the degree of its validation.
            </p>
            <div className="mt-8 flex gap-3">
              <span className="px-3 py-1.5 bg-surface-container text-xs text-on-secondary-container rounded-lg font-medium">Philosophy</span>
              <span className="px-3 py-1.5 bg-surface-container text-xs text-on-secondary-container rounded-lg font-medium">Logic</span>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors" />
        </div>

        <div className="col-span-12 md:col-span-7 bg-surface-container-low rounded-xl p-8 editorial-shadow space-y-6">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-bold tracking-tight">Archive Progress</h4>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
              View Full Report <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-5">
            {progressItems.map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span>{item.label}</span>
                  <span className="text-primary font-bold">{item.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-primary" 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 space-y-6">
          <h4 className="text-xl font-bold tracking-tight ml-2">Recent Acquisitions</h4>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden editorial-shadow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50">
                  <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Term</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Category</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Date Added</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAcquisitions.map((item, i) => (
                  <tr 
                    key={item.term} 
                    className={`hover:bg-surface-container-low transition-colors cursor-pointer group ${i % 2 === 1 ? 'bg-surface-container-low/20' : ''}`}
                  >
                    <td className="px-6 py-5">
                      <div className="font-bold text-on-surface group-hover:text-primary transition-colors">{item.term}</div>
                      <div className="text-[10px] text-on-surface-variant font-medium">{item.origin}</div>
                    </td>
                    <td className="px-6 py-5 text-sm text-on-surface-variant font-medium">{item.category}</td>
                    <td className="px-6 py-5 text-sm text-on-surface-variant font-medium">{item.date}</td>
                    <td className="px-6 py-5">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
                        item.status === 'Mastered' ? 'bg-green-100 text-green-700' :
                        item.status === 'Learning' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 space-y-6">
          <h4 className="text-xl font-bold tracking-tight ml-2">Quick Access</h4>
          <div className="space-y-4">
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10 flex flex-col items-center text-center group cursor-pointer hover:bg-primary/10 transition-all">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/20">
                <Brain size={24} />
              </div>
              <h5 className="font-bold text-on-surface">Daily Review Session</h5>
              <p className="text-xs text-on-surface-variant mt-2">24 words due for reinforcement</p>
              <button className="mt-4 px-6 py-2 bg-primary text-white text-[10px] font-bold rounded-full uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                Start Now
              </button>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-6 editorial-shadow border border-outline-variant/10 group cursor-pointer hover:translate-x-1 transition-transform">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <FolderHeart size={20} />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold">Vocabulary Session #42</h5>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold mt-0.5">Last opened 2h ago</p>
                </div>
                <ChevronRight size={18} className="text-on-surface-variant" />
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-6 editorial-shadow border border-outline-variant/10 group cursor-pointer hover:translate-x-1 transition-transform">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <BookOpenText size={20} />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold">Linguistic Library</h5>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold mt-0.5">Recommended Reading</p>
                </div>
                <ChevronRight size={18} className="text-on-surface-variant" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
