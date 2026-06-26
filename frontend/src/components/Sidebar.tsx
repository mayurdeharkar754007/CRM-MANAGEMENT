"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Kanban, PieChart, Settings, LogOut, Calendar, Inbox, Link as LinkIcon, ChevronLeft, ChevronRight, Search, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard className="mr-3 h-5 w-5" />, path: '/dashboard' },
    { name: 'Inbox', icon: <Inbox className="mr-3 h-5 w-5" />, path: '/inbox' },
    { name: 'Leads', icon: <Users className="mr-3 h-5 w-5" />, path: '/leads' },
    { name: 'Pipeline', icon: <Kanban className="mr-3 h-5 w-5" />, path: '/pipeline' },
    { name: 'Calendar', icon: <Calendar className="mr-3 h-5 w-5" />, path: '/calendar' },
    { name: 'Reports', icon: <PieChart className="mr-3 h-5 w-5" />, path: '/reports' },
    { name: 'Integrations', icon: <LinkIcon className="mr-3 h-5 w-5" />, path: '/integrations' },
    { name: 'Settings', icon: <Settings className="mr-3 h-5 w-5" />, path: '/settings' },
  ];

  return (
    <motion.div 
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex h-screen flex-col bg-[#0f172a]/95 backdrop-blur-xl border-r border-slate-800/80 text-slate-300 shadow-2xl z-20 relative overflow-visible"
    >
      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-slate-800 border border-slate-700 text-slate-300 rounded-full p-1 hover:bg-slate-700 hover:text-white transition-colors z-50 shadow-md"
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Organization Switcher / Logo */}
      <div className={`flex h-16 items-center border-b border-slate-800/80 gap-3 transition-all ${isCollapsed ? 'justify-center px-0' : 'px-4'}`}>
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 rounded-md blur opacity-50"></div>
          <Image src="/logo.png" alt="Smart CRM" width={32} height={32} className="rounded-md relative z-10" />
        </div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="flex flex-col overflow-hidden whitespace-nowrap">
              <span className="text-sm font-bold text-white tracking-wide leading-tight">Smart CRM</span>
              <span className="text-[10px] text-slate-400 font-medium">Enterprise Edition</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Search / Cmd+K */}
      <div className={`px-3 py-4 ${isCollapsed ? 'hidden' : 'block'}`}>
        <button className="w-full flex items-center justify-between bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors group shadow-inner">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 group-hover:text-blue-400 transition-colors" />
            <span>Search...</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="bg-slate-700 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold text-slate-300 border border-slate-600">⌘</kbd>
            <kbd className="bg-slate-700 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold text-slate-300 border border-slate-600">K</kbd>
          </div>
        </button>
      </div>

      <div className={`flex-1 overflow-y-auto ${isCollapsed ? 'py-4' : 'py-2'} no-scrollbar`}>
        <nav className="flex flex-col space-y-1.5 px-3">
          {menuItems.map((item, index) => {
            const isActive = mounted && pathname === item.path;
            return (
              <motion.div key={item.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="relative group">
                {isActive && (
                  <motion.div layoutId="sidebar-active" className="absolute inset-0 bg-blue-600/10 border border-blue-500/20 rounded-lg z-0 pointer-events-none" />
                )}
                <Link href={item.path} className={`relative z-10 flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 group-hover:bg-slate-800/80 ${isActive ? 'text-blue-400 shadow-[inset_2px_0_0_0_#3b82f6]' : 'text-slate-400 hover:text-slate-200'} ${isCollapsed ? 'justify-center px-0' : ''}`}>
                  <span className={`${isActive ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-300'} transition-colors`}>{item.icon}</span>
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="ml-3 overflow-hidden whitespace-nowrap">
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Notification Badge Example */}
                  {!isCollapsed && item.name === 'Inbox' && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      3
                    </motion.div>
                  )}
                  {isCollapsed && item.name === 'Inbox' && (
                     <div className="absolute top-1 right-1 h-2 w-2 bg-blue-500 rounded-full border border-slate-900"></div>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 border border-slate-700 shadow-xl">
                      {item.name}
                    </div>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>

      {/* User Profile Quick Menu */}
      <div className="border-t border-slate-800/80 p-3">
        <div className={`flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/80 transition-colors cursor-pointer ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="relative">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`} alt="Avatar" className="h-9 w-9 rounded-full border border-slate-700 bg-slate-800" />
            <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-slate-900"></div>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Administrator'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email || 'admin@smartcrm.com'}</p>
            </div>
          )}
          {!isCollapsed && <Settings className="h-4 w-4 text-slate-500 hover:text-white transition-colors" />}
        </div>
      </div>
    </motion.div>
  );
}
