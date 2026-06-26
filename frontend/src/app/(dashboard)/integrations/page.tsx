"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Plus, ArrowRightLeft, Database, Zap, Star, MessageSquare, Mail, CreditCard, Send, Briefcase, Video, Headphones, MessageCircle, GitBranch, Calculator, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const integrationsData = [
  { id: 1, name: 'Slack', category: 'Communication', popular: true, description: 'Send deal updates directly to your team channels.', status: 'Connected', icon: <MessageSquare className="h-7 w-7 text-pink-600" />, bg: 'bg-pink-100 dark:bg-pink-900/30' },
  { id: 2, name: 'Google Workspace', category: 'Productivity', popular: true, description: 'Sync your calendar, emails, and drive.', status: 'Connected', icon: <Mail className="h-7 w-7 text-blue-600" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { id: 3, name: 'Stripe', category: 'Finance', popular: true, description: 'Invoice clients and track payments from closed won deals.', status: 'Not Connected', icon: <CreditCard className="h-7 w-7 text-indigo-600" />, bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
  { id: 4, name: 'Mailchimp', category: 'Marketing', popular: false, description: 'Automatically add new leads to your marketing campaigns.', status: 'Not Connected', icon: <Send className="h-7 w-7 text-yellow-600" />, bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { id: 5, name: 'Zapier', category: 'Productivity', popular: true, description: 'Automate workflows by connecting to 5,000+ apps.', status: 'Not Connected', icon: <Zap className="h-7 w-7 text-orange-600" />, bg: 'bg-orange-100 dark:bg-orange-900/30' },
  { id: 6, name: 'HubSpot', category: 'Marketing', popular: true, description: 'Two-way sync for leads, contacts, and marketing analytics.', status: 'Connected', icon: <Briefcase className="h-7 w-7 text-orange-500" />, bg: 'bg-orange-50 dark:bg-orange-900/30' },
  { id: 7, name: 'Zoom', category: 'Communication', popular: false, description: 'Auto-generate meeting links for scheduled calls.', status: 'Not Connected', icon: <Video className="h-7 w-7 text-blue-500" />, bg: 'bg-blue-50 dark:bg-blue-900/30' },
  { id: 8, name: 'Zendesk', category: 'Support', popular: false, description: 'View support tickets directly inside lead profiles.', status: 'Not Connected', icon: <Headphones className="h-7 w-7 text-emerald-600" />, bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  { id: 9, name: 'Intercom', category: 'Support', popular: true, description: 'Sync live chat conversations to contact timelines.', status: 'Not Connected', icon: <MessageCircle className="h-7 w-7 text-blue-600" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { id: 10, name: 'GitHub', category: 'Productivity', popular: false, description: 'Link pull requests and commits to your engineering tasks.', status: 'Connected', icon: <GitBranch className="h-7 w-7 text-slate-700 dark:text-slate-300" />, bg: 'bg-slate-200 dark:bg-slate-800' },
  { id: 11, name: 'QuickBooks', category: 'Finance', popular: false, description: 'Automate accounting and sync expense reports.', status: 'Not Connected', icon: <Calculator className="h-7 w-7 text-green-600" />, bg: 'bg-green-100 dark:bg-green-900/30' },
  { id: 12, name: 'Notion', category: 'Productivity', popular: true, description: 'Embed CRM reports directly into Notion workspaces.', status: 'Not Connected', icon: <FileText className="h-7 w-7 text-slate-800 dark:text-slate-200" />, bg: 'bg-slate-100 dark:bg-slate-800' }
];

const categories = ['All Apps', 'Communication', 'Productivity', 'Finance', 'Marketing', 'Support'];

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState('All Apps');

  const filteredIntegrations = integrationsData.filter(app => 
    activeCategory === 'All Apps' ? true : app.category === activeCategory
  );

  const connectedCount = integrationsData.filter(app => app.status === 'Connected').length;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">App Marketplace</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Connect your favorite tools to automate your workflow.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all">
          <Plus className="h-4 w-4 mr-2" /> Request App
        </Button>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50 border-slate-200 dark:border-slate-800 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Connections</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{connectedCount}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50 border-slate-200 dark:border-slate-800 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl text-blue-600 dark:text-blue-400"><ArrowRightLeft className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">API Calls This Month</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">124.5K</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50 border-slate-200 dark:border-slate-800 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-xl text-purple-600 dark:text-purple-400"><Database className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Data Synced</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">2.4 GB</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors border-b-2 ${
              activeCategory === cat 
                ? 'border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' 
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* App Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredIntegrations.map((app) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={app.id}
            >
              <Card className={`h-full flex flex-col transition-all duration-300 border ${
                app.status === 'Connected' 
                  ? 'border-emerald-200 dark:border-emerald-900/30 shadow-[0_0_15px_rgba(16,185,129,0.05)] hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] dark:bg-slate-900/80' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-200 hover:shadow-lg dark:hover:border-slate-700 dark:bg-slate-900'
              }`}>
                <CardHeader className="flex-1 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`h-14 w-14 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center overflow-hidden ${app.bg}`}>
                      {app.icon}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {app.status === 'Connected' && (
                        <span className="flex items-center text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="h-3 w-3 mr-1" /> Active
                        </span>
                      )}
                      {app.popular && (
                        <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400 border-none font-semibold text-[10px]">
                          <Star className="h-3 w-3 mr-1 fill-amber-500 text-amber-500" /> Popular
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <CardTitle className="text-lg text-slate-800 dark:text-slate-100">{app.name}</CardTitle>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {app.category}
                    </span>
                  </div>
                  <CardDescription className="text-sm leading-relaxed dark:text-slate-400 line-clamp-2">
                    {app.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 mt-auto">
                  {app.status === 'Connected' ? (
                    <Button variant="outline" className="w-full text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                      Configure Settings
                    </Button>
                  ) : (
                    <Button className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium transition-colors">
                      <Zap className="h-4 w-4 mr-2" /> Connect App
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
