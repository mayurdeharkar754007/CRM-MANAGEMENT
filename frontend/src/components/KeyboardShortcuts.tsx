"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      // Ignore shortcuts if user is typing in an input
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === '?') {
        setIsOpen(prev => !prev);
      }
      
      // We'll let CMD+K be handled by CommandPalette.
      
      if (e.key === '1') {
        router.push('/dashboard');
      }
      if (e.key === '2') {
        router.push('/leads');
      }
      if (e.key === '3') {
        router.push('/pipeline');
      }
      if (e.key === 'c') {
        // Trigger generic add lead - could route to a page or open a global modal.
        // For now, let's route to leads page where they can add it.
        router.push('/leads');
      }
      
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [router]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <div className="flex items-center gap-2">
                <Keyboard className="h-5 w-5 text-blue-600" />
                <h2 className="font-semibold text-slate-800 dark:text-slate-100">Keyboard Shortcuts</h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <ShortcutRow keys={['⌘', 'K']} description="Open Command Palette" />
              <ShortcutRow keys={['?']} description="Show Keyboard Shortcuts" />
              <ShortcutRow keys={['C']} description="Create New Lead" />
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Navigation</p>
                <ShortcutRow keys={['1']} description="Go to Dashboard" />
                <ShortcutRow keys={['2']} description="Go to Leads" />
                <ShortcutRow keys={['3']} description="Go to Pipeline" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ShortcutRow({ keys, description }: { keys: string[], description: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-600 dark:text-slate-300">{description}</span>
      <div className="flex gap-1">
        {keys.map((k, i) => (
          <kbd key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-mono font-medium text-slate-600 dark:text-slate-300 shadow-sm">
            {k}
          </kbd>
        ))}
      </div>
    </div>
  );
}
