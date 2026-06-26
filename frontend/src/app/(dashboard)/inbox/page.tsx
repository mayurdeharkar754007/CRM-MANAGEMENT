"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, Check, Star, Paperclip, Search, Send, File, Trash, Archive, 
  Reply, MoreVertical, X, Edit3, Bot, Sparkles, Inbox as InboxIcon, 
  CornerUpLeft, Clock, Forward, FolderOpen, Zap, Target, BarChart2,
  AlertCircle, ShieldCheck, User, Calendar as CalendarIcon, Briefcase, Plus, Hash,
  Settings, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InboxPage() {
  const [emails, setEmails] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [selectedEmail, setSelectedEmail] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // AI Mock States
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setEmails([
        { _id: '1', sender: 'Alice Freeman', email: 'alice.f@enterprise.com', subject: 'Re: Enterprise Pricing Plan', body: 'Hi Admin,\n\nI wanted to follow up regarding our previous conversation about the enterprise pricing plan. We are very interested in moving forward but need to clarify a few points regarding the API rate limits and SLAs. Could we schedule a quick 15-minute call tomorrow?\n\nBest,\nAlice', time: '10:42 AM', isUnread: true, folder: 'inbox', tags: ['Important', 'Lead'], score: 98, avatar: 'A' },
        { _id: '2', sender: 'Bob Smith', email: 'bob@techstartup.io', subject: 'Project Kickoff Requirements', body: 'Attached are the requirements for the new project. Let me know if you have any questions. We need to align on the timeline by Friday.', time: '09:15 AM', isUnread: true, folder: 'inbox', tags: ['Project'], score: 85, avatar: 'B' },
        { _id: '3', sender: 'Carol Taylor', email: 'carol@analytics.co', subject: 'Q3 Analytics Report', body: 'The Q3 analytics report is ready for review. Growth is up 15% quarter over quarter. See attached PDF.', time: 'Yesterday', isUnread: false, folder: 'inbox', tags: [], score: 60, avatar: 'C' },
        { _id: '4', sender: 'Acme Corp', email: 'billing@acmecorp.com', subject: 'Invoice Payment Confirmation', body: 'We have successfully received your payment for Invoice #4829. Thank you for your business.', time: 'Mon', isUnread: false, folder: 'inbox', tags: ['Billing'], score: 40, avatar: 'AC' },
        { _id: '5', sender: 'System Alert', email: 'noreply@smartcrm.com', subject: 'New Lead Assigned to You', body: 'You have a new high-priority lead assigned to you: Tony Stark. Please follow up within 24 hours.', time: 'Mon', isUnread: false, folder: 'inbox', tags: ['Alert'], score: 95, avatar: 'S' },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const handleEmailClick = (email: any) => {
    setSelectedEmail(email);
    setAiSummary(null);
    if (email.isUnread) {
      setEmails(emails.map(e => e._id === email._id ? { ...e, isUnread: false } : e));
    }
  };

  const generateAISummary = () => {
    setIsSummarizing(true);
    setTimeout(() => {
      setAiSummary(`The sender is interested in the Enterprise Plan but needs clarification on API rate limits and SLAs. They requested a 15-minute call tomorrow to align.`);
      setIsSummarizing(false);
    }, 1200);
  };

  const filteredEmails = emails.filter(e => {
    const matchesSearch = e.subject.toLowerCase().includes(searchQuery.toLowerCase()) || e.sender.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'All' ? true : activeTab === 'Unread' ? e.isUnread : e.tags.includes('Important');
    const matchesFolder = e.folder === activeFolder;
    return matchesSearch && matchesTab && matchesFolder;
  });

  const groupedEmails = filteredEmails.reduce((acc, email) => {
    let group = 'Older';
    if (email.time.includes('AM') || email.time.includes('PM')) group = 'Today';
    else if (email.time === 'Yesterday') group = 'Yesterday';
    else group = 'Earlier this week';
    
    if (!acc[group]) acc[group] = [];
    acc[group].push(email);
    return acc;
  }, {} as Record<string, any[]>);
  
  const groupOrder = ['Today', 'Yesterday', 'Earlier this week', 'Older'];
  const sortedGroups = Object.keys(groupedEmails).sort((a, b) => groupOrder.indexOf(a) - groupOrder.indexOf(b));

  // Animation variants
  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };
  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-12 relative min-h-screen font-sans">
      
      {/* Ambient Lighting Background */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/10 dark:bg-violet-500/10 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen" />

      {/* 1. FLOATING TOP NAVBAR */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} 
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/60 dark:bg-slate-950/60 backdrop-blur-2xl border border-slate-200/50 dark:border-slate-800/50 p-3 rounded-3xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 mb-6 z-20 relative sticky top-6">
        
        <div className="flex items-center gap-3 pl-2">
          <div className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <InboxIcon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Inbox</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-emerald-500" /> Synced</span>
              <span>•</span>
              <span>2 Unread</span>
            </div>
          </div>
        </div>

        {/* Global AI Search */}
        <div className="hidden lg:flex flex-1 max-w-xl relative group">
          <div className="absolute left-3 top-2.5 flex items-center justify-center h-5 w-5 rounded-md bg-blue-100 dark:bg-blue-900/50">
            <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
          </div>
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ask AI to find emails, contacts, or topics... (⌘K)" 
            className="pl-10 pr-10 h-10 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200/60 dark:border-slate-800/60 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner w-full" 
          />
          <div className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5">⌘K</div>
        </div>

        <div className="flex items-center gap-2 pr-1">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
            <CalendarIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
            <Settings className="h-4 w-4" />
          </Button>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>
          <Button className="h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/20 px-5 gap-2 transition-all">
            <Edit3 className="h-4 w-4" /> Compose
          </Button>
        </div>
      </motion.div>

      {/* 12-COLUMN MAIN WORKSPACE */}
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 h-[calc(100vh-180px)] min-h-[700px]">
        
        {/* =======================
            LEFT SIDEBAR (2 Cols)
        ======================== */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <motion.div variants={itemVariants} className="flex-1 bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-4 flex flex-col shadow-xl shadow-slate-200/5 dark:shadow-black/20">
            
            <div className="space-y-1 mb-6">
              {[
                { id: 'inbox', label: 'Inbox', icon: InboxIcon, count: 2, color: 'text-blue-500', bg: 'bg-blue-500' },
                { id: 'starred', label: 'Starred', icon: Star, count: 0, color: 'text-amber-500', bg: 'bg-amber-500' },
                { id: 'drafts', label: 'Drafts', icon: File, count: 1, color: 'text-slate-500', bg: 'bg-slate-500' },
                { id: 'sent', label: 'Sent', icon: Send, count: 0, color: 'text-emerald-500', bg: 'bg-emerald-500' },
              ].map(f => (
                <button 
                  key={f.id}
                  onClick={() => setActiveFolder(f.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group ${activeFolder === f.id ? 'bg-white dark:bg-slate-900 shadow-sm border border-slate-200/50 dark:border-slate-800/50' : 'hover:bg-white/50 dark:hover:bg-slate-900/30'}`}
                >
                  <div className="flex items-center gap-3">
                    <f.icon className={`h-4 w-4 ${activeFolder === f.id ? f.color : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'}`} />
                    <span className={`text-sm font-medium ${activeFolder === f.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'}`}>
                      {f.label}
                    </span>
                  </div>
                  {f.count > 0 && (
                    <Badge className={`px-1.5 py-0 min-w-[20px] h-5 flex justify-center text-[10px] border-0 ${activeFolder === f.id ? `${f.bg} text-white shadow-md shadow-${f.bg}/30` : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                      {f.count}
                    </Badge>
                  )}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-3">CRM Pipelines</h3>
              <div className="space-y-1">
                <div className="w-full flex items-center px-3 py-2 hover:bg-white/50 dark:hover:bg-slate-900/30 rounded-xl transition-all cursor-pointer group">
                  <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] mr-3"></div>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">Active Leads</span>
                </div>
                <div className="w-full flex items-center px-3 py-2 hover:bg-white/50 dark:hover:bg-slate-900/30 rounded-xl transition-all cursor-pointer group">
                  <div className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)] mr-3"></div>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">Negotiations</span>
                </div>
                <div className="w-full flex items-center px-3 py-2 hover:bg-white/50 dark:hover:bg-slate-900/30 rounded-xl transition-all cursor-pointer group">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] mr-3"></div>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200">Closed Won</span>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <div className="p-3 bg-gradient-to-br from-blue-50/50 to-violet-50/50 dark:from-slate-900/50 dark:to-slate-800/50 rounded-2xl border border-blue-100/50 dark:border-slate-700/50 flex items-center gap-3 shadow-inner">
                <div className="relative">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center border-2 border-white dark:border-slate-900">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">Mayur D.</p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Online</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>

        {/* =======================
            MESSAGE LIST (4 Cols)
        ======================== */}
        <div className="lg:col-span-4 flex flex-col h-full">
          <motion.div variants={itemVariants} className="flex-1 bg-white/60 dark:bg-slate-950/60 backdrop-blur-2xl border border-slate-200/60 dark:border-slate-800/60 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/5 dark:shadow-black/20 flex flex-col">
            
            <div className="p-4 border-b border-slate-100 dark:border-slate-800/60">
              <div className="flex gap-2 p-1 bg-slate-100/50 dark:bg-slate-900/50 rounded-xl border border-slate-200/50 dark:border-slate-800/50 shadow-inner">
                {['All', 'Unread', 'Important'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === tab ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
              {loading ? (
                <div className="flex items-center justify-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>
              ) : (
                <div className="p-3 space-y-6">
                  {sortedGroups.map(group => (
                    <div key={group} className="space-y-2">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm py-1 z-10">{group}</h4>
                      <AnimatePresence>
                        {groupedEmails[group].map((email: any) => (
                          <motion.div
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            key={email._id}
                            onClick={() => handleEmailClick(email)}
                            className={`p-4 rounded-2xl cursor-pointer transition-all border relative overflow-hidden group
                              ${selectedEmail?._id === email._id 
                                ? 'bg-blue-50/80 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/50 shadow-md shadow-blue-500/5' 
                                : 'bg-white dark:bg-slate-900/50 border-transparent hover:border-slate-200 dark:hover:border-slate-700/50 hover:shadow-lg'}
                            `}
                          >
                            {email.isUnread && (
                              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                            )}

                            <div className="flex justify-between items-start mb-2 pl-2">
                              <div className="flex items-center gap-3">
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shadow-inner border
                                  ${selectedEmail?._id === email._id ? 'bg-blue-600 text-white border-blue-700' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`}>
                                  {email.avatar}
                                </div>
                                <div>
                                  <span className={`text-sm ${email.isUnread ? 'font-bold text-slate-900 dark:text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>
                                    {email.sender}
                                  </span>
                                  {email.tags.includes('Important') && (
                                    <Badge className="ml-2 text-[8px] uppercase tracking-widest px-1.5 py-0 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 border-0">Urgent</Badge>
                                  )}
                                </div>
                              </div>
                              <span className="text-[10px] font-medium text-slate-400">{email.time}</span>
                            </div>

                            <div className="pl-11">
                              <h4 className={`text-sm mb-1 line-clamp-1 ${email.isUnread ? 'font-bold text-slate-800 dark:text-slate-200' : 'font-medium text-slate-600 dark:text-slate-400'}`}>
                                {email.subject}
                              </h4>
                              <p className="text-xs text-slate-500 dark:text-slate-500 line-clamp-2 leading-relaxed">
                                {email.body}
                              </p>
                              
                              {email.score && (
                                <div className="mt-3 flex items-center gap-2">
                                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded text-[10px] font-bold text-slate-500">
                                    <Sparkles className="h-3 w-3 text-amber-500" /> Lead Score: {email.score}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Hover Actions */}
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg">
                              <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-slate-400 hover:text-emerald-500"><Check className="h-3.5 w-3.5" /></Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-slate-400 hover:text-red-500"><Trash className="h-3.5 w-3.5" /></Button>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* =======================
            EMAIL PREVIEW (6 Cols)
        ======================== */}
        <div className="lg:col-span-6 flex flex-col h-full">
          <motion.div variants={itemVariants} className="flex-1 bg-white/70 dark:bg-slate-950/70 backdrop-blur-3xl border border-slate-200/60 dark:border-slate-800/60 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/10 dark:shadow-black/40 flex flex-col relative">
            
            {selectedEmail ? (
              <>
                {/* Preview Header */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/30 flex items-start justify-between backdrop-blur-md sticky top-0 z-10">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-lg font-black text-white shadow-lg shadow-blue-500/20 border-2 border-white dark:border-slate-900">
                      {selectedEmail.avatar}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{selectedEmail.subject}</h3>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedEmail.sender}</span>
                        <span>&lt;{selectedEmail.email}&gt;</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-400 mr-2">{selectedEmail.time}</span>
                    <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl border-slate-200 dark:border-slate-700 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800"><Reply className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl border-slate-200 dark:border-slate-700 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800"><MoreVertical className="h-4 w-4" /></Button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 p-8">
                  
                  {/* AI Summary Block */}
                  {selectedEmail.subject.includes('Enterprise') && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                      <div className="p-[1px] rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-violet-500 overflow-hidden shadow-lg shadow-blue-500/10">
                        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl relative">
                          <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none"><Sparkles className="h-24 w-24" /></div>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-blue-500" /> AI Executive Summary
                            </h4>
                            {!aiSummary && (
                              <Button onClick={generateAISummary} disabled={isSummarizing} variant="ghost" size="sm" className="h-7 text-xs bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md">
                                {isSummarizing ? 'Analyzing...' : 'Generate'}
                              </Button>
                            )}
                          </div>
                          
                          <AnimatePresence>
                            {aiSummary && (
                              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {aiSummary}
                                <div className="mt-4 flex gap-2">
                                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0 text-[10px] font-bold uppercase tracking-widest"><CheckCircle2 className="h-3 w-3 mr-1" /> Action Required</Badge>
                                  <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-0 text-[10px] font-bold uppercase tracking-widest"><CalendarIcon className="h-3 w-3 mr-1" /> Meeting Request</Badge>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Email Body */}
                  <div className="prose dark:prose-invert prose-slate max-w-none text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed whitespace-pre-wrap">
                    {selectedEmail.body}
                  </div>

                  {/* Smart Replies */}
                  <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800/60">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Bot className="h-4 w-4" /> Suggested Replies</h4>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="outline" className="rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm transition-all">
                        Yes, let's schedule a call.
                      </Button>
                      <Button variant="outline" className="rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm transition-all">
                        I'll review and get back to you.
                      </Button>
                      <Button variant="outline" className="rounded-xl border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 shadow-sm transition-all">
                        <CalendarIcon className="h-4 w-4 mr-2" /> Share Availability
                      </Button>
                    </div>
                  </div>

                </div>

                {/* Reply Box */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30">
                  <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-inner focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all">
                    <textarea 
                      placeholder={`Reply to ${selectedEmail.sender}...`}
                      className="w-full bg-transparent border-none focus:ring-0 resize-none text-sm p-3 h-20 placeholder:text-slate-400"
                    />
                    <div className="flex items-center justify-between px-2 pb-1">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><Paperclip className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><Sparkles className="h-4 w-4" /></Button>
                      </div>
                      <Button className="h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 px-4">
                        <Send className="h-3 w-3 mr-2" /> Send
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-12 text-center opacity-60">
                <div className="h-24 w-24 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-6 shadow-inner">
                  <InboxIcon className="h-10 w-10 text-slate-300 dark:text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">Select an email</h3>
                <p className="text-sm max-w-sm leading-relaxed">Choose an email from the list to read it, generate AI summaries, and reply.</p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* =======================
          BOTTOM KPI WIDGETS
      ======================== */}
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6 relative z-10">
        
        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-blue-500/50 transition-colors group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border border-blue-200 dark:border-blue-800/50 group-hover:scale-110 transition-transform">
                <Reply className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Response Time</p>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">1.2 hrs</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-colors group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/50 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Replied Today</p>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">24</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-amber-500/50 transition-colors group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center border border-amber-200 dark:border-amber-800/50 group-hover:scale-110 transition-transform">
                <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Follow-ups Due</p>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">5</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-3xl overflow-hidden hover:border-violet-500/50 transition-colors group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center border border-violet-200 dark:border-violet-800/50 group-hover:scale-110 transition-transform">
                <BarChart2 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Inbox Zero Status</p>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">85%</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>

    </div>
  );
}
