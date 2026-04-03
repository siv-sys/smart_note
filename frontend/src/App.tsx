import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import AddWord from './pages/AddWord';
import FolderView from './pages/FolderView';
import AdminPanel from './pages/AdminPanel';
import Analytics from './pages/Analytics';
import FoldersOverview from './pages/FoldersOverview';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState('archive');

  const renderView = () => {
    switch (currentView) {
      case 'archive':
        return <Dashboard />;
      case 'add':
        return <AddWord onCancel={() => setCurrentView('archive')} />;
      case 'folders':
        return <FoldersOverview onSelectFolder={() => setCurrentView('folder')} />;
      case 'folder':
        return <FolderView onBack={() => setCurrentView('folders')} />;
      case 'admin':
        return <AdminPanel />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 ml-64 flex flex-col">
        <TopNav />
        
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
