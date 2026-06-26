"use client";

import { Bell, Search, Sun, Moon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NotificationDrawer from '@/components/NotificationDrawer';

export default function TopNav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex h-16 items-center justify-between border-b bg-white/70 dark:bg-slate-900/70 backdrop-blur-md dark:border-slate-800 px-6 z-10 shadow-sm"
      >
        <div className="flex flex-1 items-center">
          <div className="relative w-full max-w-md group cursor-text" onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}>
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            <div className="w-full h-9 flex items-center bg-slate-50/50 dark:bg-slate-800/50 text-slate-400 text-sm pl-9 pr-3 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm group-hover:border-blue-400 transition-all duration-300">
              <span>Search or jump to...</span>
              <div className="ml-auto flex items-center space-x-1">
                <kbd className="hidden sm:inline-block rounded bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-300">⌘</kbd>
                <kbd className="hidden sm:inline-block rounded bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-300">K</kbd>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {mounted && (
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all duration-200"
            >
              <motion.div whileTap={{ rotate: 180, scale: 0.8 }} transition={{ duration: 0.2 }}>
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </motion.div>
            </button>
          )}
          <button onClick={() => setIsNotifOpen(true)} className="relative rounded-full p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all duration-200">
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-600 ring-2 ring-white dark:ring-slate-900"></span>
            <motion.div whileHover={{ rotate: [0, -15, 15, -15, 15, 0] }} transition={{ duration: 0.5 }}>
              <Bell className="h-5 w-5" />
            </motion.div>
          </button>
          <div className="flex items-center space-x-3 border-l border-slate-200 dark:border-slate-700 pl-4 cursor-pointer group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md"
            >
              MD
            </motion.div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Mayur Deharkar</span>
          </div>
        </div>
      </motion.header>
      <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </>
  );
}
