"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, UserPlus, FileEdit, CheckCircle2, ChevronRight, Check } from 'lucide-react';
import { io } from 'socket.io-client';
import { Button } from '@/components/ui/button';

export default function NotificationDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [notifications, setNotifications] = useState<{ id: string, message: string, time: Date, type: string, read: boolean, actionLabel?: string }[]>([
    { id: '1', message: 'Welcome to Smart CRM! Your dashboard is ready.', time: new Date(), type: 'system', read: false },
    { id: '2', message: 'Weekly report is ready for download.', time: new Date(Date.now() - 3600000), type: 'system', read: true, actionLabel: 'Download' }
  ]);

  useEffect(() => {
    const socketUrl = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace('/api', '') : 'http://localhost:5000';
    const socket = io(socketUrl);

    socket.on('leadUpdated', (lead) => {
      setNotifications(prev => [{
        id: Math.random().toString(),
        message: `Lead ${lead.fullName} was updated to ${lead.status}`,
        time: new Date(),
        type: 'update',
        read: false,
        actionLabel: 'View Lead'
      }, ...prev]);
    });

    socket.on('leadCreated', (lead) => {
      setNotifications(prev => [{
        id: Math.random().toString(),
        message: `New lead added: ${lead.fullName}`,
        time: new Date(),
        type: 'create',
        read: false,
        actionLabel: 'View Lead'
      }, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 sm:w-96 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-slate-200/50 dark:border-slate-800/50 shadow-2xl z-50 flex flex-col"
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Bell className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white border-2 border-white dark:border-slate-900">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <h2 className="font-semibold text-slate-800 dark:text-slate-100">Notifications</h2>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead} className="h-8 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 px-2">
                    <Check className="h-3 w-3 mr-1" /> Mark all read
                  </Button>
                )}
                <button onClick={onClose} className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <Bell className="h-10 w-10 text-slate-200 dark:text-slate-700 mb-3" />
                  <p>No notifications yet</p>
                </div>
              ) : (
                notifications.map((notif, index) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
                    key={notif.id} 
                    onClick={() => markAsRead(notif.id)}
                    className={`group relative flex gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                      notif.read 
                        ? 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/80' 
                        : 'bg-white dark:bg-slate-800 border-blue-100 dark:border-blue-900/30 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {!notif.read && (
                      <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500" />
                    )}
                    <div className={`mt-0.5 p-2 rounded-lg flex-shrink-0 h-fit transition-colors ${
                      notif.type === 'create' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 
                      notif.type === 'system' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' : 
                      'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {notif.type === 'create' ? <UserPlus className="h-4 w-4" /> : notif.type === 'system' ? <CheckCircle2 className="h-4 w-4" /> : <FileEdit className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm mb-1 ${notif.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-800 dark:text-slate-200 font-medium'}`}>
                        {notif.message}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{notif.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        {notif.actionLabel && (
                          <span className={`text-[11px] font-semibold flex items-center transition-colors ${notif.read ? 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300' : 'text-blue-600 dark:text-blue-400'}`}>
                            {notif.actionLabel} <ChevronRight className="h-3 w-3 ml-0.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
