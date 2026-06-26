"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Calendar as CalendarIcon, Clock, Video, Users, ChevronLeft, ChevronRight,
  Plus, Search, Bell, Settings, MoreHorizontal, ChevronDown, CheckCircle2,
  Sparkles, AlignLeft, AlertCircle, Maximize2, Zap, LayoutGrid, Activity
} from 'lucide-react';

export default function CalendarPage() {
  const [currentView, setCurrentView] = useState('Week');

  // Animation variants
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.05, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
  };

  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

  return (
    <div className="max-w-[1600px] mx-auto pb-12 relative min-h-screen font-sans">
      
      {/* Ambient Lighting Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-violet-600/10 dark:bg-violet-500/10 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen" />

      {/* 1. FLOATING TOP HEADER */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} 
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/60 dark:bg-slate-950/60 backdrop-blur-2xl border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-3xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 mb-8 z-20 relative sticky top-6">
        
        {/* Left Side: Today & Views */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <CalendarIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Oct 24, 2026</h2>
              <p className="text-xs text-slate-500 font-medium">Week 43 • 3 Meetings</p>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden lg:block mx-2"></div>
          <div className="bg-slate-100/50 dark:bg-slate-900/50 p-1 rounded-xl flex items-center border border-slate-200/50 dark:border-slate-800/50 shadow-inner">
            {['Day', 'Week', 'Month'].map(view => (
              <button 
                key={view}
                onClick={() => setCurrentView(view)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${currentView === view ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Quick Search */}
        <div className="hidden lg:flex flex-1 max-w-md relative group">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <Input placeholder="Search meetings, events, or team members... (⌘K)" 
            className="pl-10 h-10 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200/60 dark:border-slate-800/60 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner w-full" />
        </div>

        {/* Right Side: Actions */}
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 relative group">
            <Bell className="h-4 w-4 group-hover:rotate-12 transition-transform" />
            <span className="absolute top-2 right-2.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
          </Button>
          <Button className="h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/20 px-5 gap-2 transition-all">
            <Plus className="h-4 w-4" /> New Event
          </Button>
        </div>
      </motion.div>

      {/* 12-COLUMN MAIN GRID */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* =======================
            LEFT SIDEBAR (2 Cols)
        ======================== */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mini Calendar Card */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl rounded-3xl overflow-hidden group">
              <CardHeader className="pb-2 pt-6 px-6 flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800/50">
                <CardTitle className="text-sm font-bold flex items-center gap-2">October <ChevronDown className="h-3 w-3 text-slate-400" /></CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"><ChevronLeft className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"><ChevronRight className="h-3 w-3" /></Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">
                  <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                </div>
                <div className="grid grid-cols-7 gap-y-2 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                  {/* Mock Days */}
                  {Array.from({ length: 31 }, (_, i) => {
                    const isToday = i + 1 === 24;
                    const hasEvent = [12, 15, 18, 24, 25, 28].includes(i + 1);
                    return (
                      <div key={i} className={`h-7 w-7 mx-auto flex items-center justify-center rounded-full relative cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors
                        ${isToday ? 'bg-blue-600 text-white shadow-md shadow-blue-500/40 font-bold hover:bg-blue-700 dark:hover:bg-blue-500' : ''}`}>
                        {i + 1}
                        {hasEvent && !isToday && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Smart Filters */}
          <motion.div variants={itemVariants} className="px-2">
            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-4">My Calendars</h3>
            <div className="space-y-1">
              <div className="flex items-center gap-3 px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl cursor-pointer transition-colors group">
                <div className="h-4 w-4 rounded bg-blue-500 border border-blue-600 shadow-[0_0_8px_rgba(59,130,246,0.5)] flex items-center justify-center"><CheckCircle2 className="h-3 w-3 text-white" /></div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">Work</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl cursor-pointer transition-colors group">
                <div className="h-4 w-4 rounded bg-violet-500 border border-violet-600 shadow-[0_0_8px_rgba(139,92,246,0.5)] flex items-center justify-center"><CheckCircle2 className="h-3 w-3 text-white" /></div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-violet-600 transition-colors">Personal</span>
              </div>
            </div>

            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-6 mb-3 px-4 flex justify-between items-center">
              Team <Plus className="h-3 w-3 cursor-pointer hover:text-slate-300" />
            </h3>
            <div className="space-y-1">
              <div className="flex items-center gap-3 px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl cursor-pointer transition-colors opacity-70">
                <div className="h-4 w-4 rounded border-2 border-emerald-500"></div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Design Team</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl cursor-pointer transition-colors opacity-70">
                <div className="h-4 w-4 rounded border-2 border-orange-500"></div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Marketing</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =======================
            MAIN CALENDAR (7 Cols)
        ======================== */}
        <div className="lg:col-span-7">
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-2xl shadow-slate-200/10 dark:shadow-black/40 rounded-3xl overflow-hidden relative">
              
              {/* Calendar Grid Header */}
              <div className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30">
                <div className="p-4 border-r border-slate-200 dark:border-slate-800/80 flex items-end justify-center pb-2 text-[10px] font-bold text-slate-400">GMT-5</div>
                {[
                  { day: 'Sun', date: '18' }, { day: 'Mon', date: '19' }, { day: 'Tue', date: '20' }, 
                  { day: 'Wed', date: '21' }, { day: 'Thu', date: '22' }, { day: 'Fri', date: '23' }, 
                  { day: 'Sat', date: '24', current: true }
                ].map((d, i) => (
                  <div key={i} className={`p-3 text-center border-r border-slate-200 dark:border-slate-800/80 relative
                    ${d.current ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${d.current ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'}`}>{d.day}</p>
                    <p className={`text-xl font-black mt-0.5 ${d.current ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-200'}`}>
                      {d.current ? <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/30">{d.date}</span> : d.date}
                    </p>
                    {d.current && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 shadow-[0_-2px_10px_rgba(59,130,246,0.5)]"></div>}
                  </div>
                ))}
              </div>

              {/* Calendar Grid Body */}
              <div className="relative h-[700px] overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5">
                
                {/* Current Time Indicator Line */}
                <div className="absolute left-[60px] right-0 top-[320px] h-px bg-red-500 z-20 pointer-events-none flex items-center shadow-[0_0_8px_rgba(239,68,68,0.8)]">
                  <div className="h-2 w-2 rounded-full bg-red-500 -ml-1"></div>
                  <div className="absolute -left-12 text-[10px] font-bold text-red-500 bg-white dark:bg-slate-950 px-1 rounded shadow-sm">11:15</div>
                </div>

                {hours.map((hour, i) => (
                  <div key={i} className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] relative group">
                    <div className="border-r border-b border-slate-200 dark:border-slate-800/80 p-2 text-right">
                      <span className="text-xs font-medium text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                        {hour > 12 ? hour - 12 : hour} {hour >= 12 ? 'PM' : 'AM'}
                      </span>
                    </div>
                    {/* Columns for days */}
                    {Array.from({ length: 7 }).map((_, colIdx) => (
                      <div key={colIdx} className={`border-r border-b border-slate-100 dark:border-slate-800/40 relative min-h-[80px]
                        hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors
                        ${colIdx === 6 ? 'bg-blue-50/30 dark:bg-blue-900/5' : ''}`}>
                      </div>
                    ))}
                  </div>
                ))}

                {/* MEETING BLOCKS (Absolute positioned within the grid) */}
                {/* Event 1 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
                  className="absolute top-[80px] left-[calc(60px+(100%/7)*1)] w-[calc(100%/7-8px)] h-[120px] ml-1 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl p-2.5 shadow-lg shadow-violet-500/20 border border-violet-400/50 group cursor-pointer hover:z-30 hover:scale-[1.02] transition-transform">
                  <h4 className="text-xs font-bold text-white mb-1 leading-tight">Product Strategy Sync</h4>
                  <p className="text-[10px] text-white/80 flex items-center gap-1 mb-2"><Clock className="h-3 w-3" /> 9:00 - 10:30</p>
                  <div className="absolute bottom-2 left-2 flex -space-x-2">
                    <div className="h-5 w-5 rounded-full bg-slate-300 border border-white"></div>
                    <div className="h-5 w-5 rounded-full bg-slate-400 border border-white"></div>
                    <div className="h-5 w-5 rounded-full bg-white/20 border border-white/50 flex items-center justify-center text-[8px] text-white">+3</div>
                  </div>
                </motion.div>

                {/* Event 2 (Current) */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
                  className="absolute top-[280px] left-[calc(60px+(100%/7)*6)] w-[calc(100%/7-8px)] h-[80px] ml-1 bg-blue-600 rounded-xl p-2.5 shadow-xl shadow-blue-600/30 border border-blue-400/50 group cursor-pointer hover:z-30 hover:scale-[1.02] transition-transform overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-0 right-0 p-1.5"><Video className="h-3 w-3 text-white/70" /></div>
                  <h4 className="text-xs font-bold text-white mb-1 leading-tight relative z-10">Client Demo: Acme Corp</h4>
                  <p className="text-[10px] text-blue-100 flex items-center gap-1 relative z-10"><Clock className="h-3 w-3" /> 11:30 - 12:30</p>
                </motion.div>

                {/* Event 3 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}
                  className="absolute top-[520px] left-[calc(60px+(100%/7)*2)] w-[calc(100%/7-8px)] h-[80px] ml-1 bg-white dark:bg-slate-800 rounded-xl p-2.5 shadow-md border-l-4 border-l-emerald-500 border border-slate-200 dark:border-slate-700 group cursor-pointer hover:z-30 hover:scale-[1.02] transition-transform">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-1 leading-tight">1:1 with Design</h4>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1"><Clock className="h-3 w-3" /> 2:30 - 3:30</p>
                </motion.div>
                
              </div>
            </Card>
          </motion.div>
        </div>

        {/* =======================
            RIGHT PANEL (3 Cols)
        ======================== */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* AI Productivity Card */}
          <motion.div variants={itemVariants}>
            <Card className="border-blue-200/60 dark:border-blue-900/40 bg-gradient-to-br from-blue-50/80 to-white/60 dark:from-slate-900/80 dark:to-slate-950/60 backdrop-blur-xl shadow-lg shadow-blue-500/5 rounded-3xl overflow-hidden relative">
              <div className="absolute -top-10 -right-10 h-32 w-32 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
              <CardHeader className="pb-3 border-b border-blue-100 dark:border-slate-800/60 px-6 pt-6">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <Sparkles className="h-4 w-4" /> AI Insights Today
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 px-6 space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-900/60 border border-blue-100 dark:border-slate-800 rounded-xl text-sm text-slate-700 dark:text-slate-300 shadow-sm relative group cursor-default">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-xl"></div>
                  <span className="font-bold">Next Meeting Prep:</span> Acme Corp demo requires the new feature presentation.
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-900/60 border border-violet-100 dark:border-slate-800 rounded-xl text-sm text-slate-700 dark:text-slate-300 shadow-sm relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-violet-500 rounded-l-xl"></div>
                  <span className="font-bold">Focus Time:</span> You have a 3-hour open block this afternoon. Protect it?
                  <Button size="sm" variant="outline" className="w-full mt-3 h-8 text-xs border-violet-200 dark:border-slate-700 hover:bg-violet-50 dark:hover:bg-slate-800">Schedule Focus</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Timeline */}
          <motion.div variants={itemVariants}>
            <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl rounded-3xl h-full">
              <CardHeader className="pb-4 pt-6 px-6 border-b border-slate-100 dark:border-slate-800/50 flex flex-row items-center justify-between">
                <CardTitle className="text-base">Upcoming Today</CardTitle>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full"><MoreHorizontal className="h-4 w-4" /></Button>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative border-l-2 border-slate-100 dark:border-slate-800 ml-3 space-y-8 pb-4">
                  
                  {/* Timeline Item 1 - Active */}
                  <div className="relative pl-6">
                    <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-950 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 p-4 rounded-2xl shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <Badge className="bg-blue-600 hover:bg-blue-600 text-[10px] uppercase tracking-widest px-2 py-0">Happening Now</Badge>
                        <Video className="h-4 w-4 text-blue-500" />
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">Client Demo: Acme Corp</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Clock className="h-3 w-3" /> 11:30 AM - 12:30 PM</p>
                      <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white h-8 text-xs rounded-lg shadow-md shadow-blue-500/20">Join Google Meet</Button>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  <div className="relative pl-6 opacity-70 hover:opacity-100 transition-opacity">
                    <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-700 border-2 border-white dark:border-slate-950"></div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Contract Review</h4>
                        <AlignLeft className="h-4 w-4 text-slate-400" />
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1"><Clock className="h-3 w-3" /> 1:00 PM - 2:00 PM</p>
                    </div>
                  </div>

                  {/* Timeline Item 3 */}
                  <div className="relative pl-6 opacity-70 hover:opacity-100 transition-opacity">
                    <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-700 border-2 border-white dark:border-slate-950"></div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">1:1 with Design</h4>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1"><Clock className="h-3 w-3" /> 2:30 PM - 3:30 PM</p>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* =======================
          BOTTOM KPI WIDGETS
      ======================== */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 relative z-10">
        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-colors group">
            <CardContent className="p-6 flex items-center gap-5">
              <div className="h-14 w-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/50 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Completed Meetings</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">12</h3>
                  <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-md">+2 this week</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-blue-500/50 transition-colors group">
            <CardContent className="p-6 flex items-center gap-5">
              <div className="h-14 w-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border border-blue-200 dark:border-blue-800/50 group-hover:scale-110 transition-transform">
                <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Time in Meetings</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">14h</h3>
                  <span className="text-xs font-bold text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">Optimal</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-violet-500/50 transition-colors group">
            <CardContent className="p-6 flex items-center gap-5">
              <div className="h-14 w-14 rounded-2xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center border border-violet-200 dark:border-violet-800/50 group-hover:scale-110 transition-transform">
                <LayoutGrid className="h-6 w-6 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Available Focus Slots</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">8</h3>
                  <span className="text-xs font-bold text-violet-500 bg-violet-50 dark:bg-violet-900/20 px-2 py-0.5 rounded-md">This week</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

    </div>
  );
}
