"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Phone, Building, Briefcase, Zap } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, CheckCircle2, ChevronRight, MessageSquare, Clock, Calendar, Check } from 'lucide-react';

const PIPELINE_STAGES = ['New Lead', 'Contacted', 'Qualified', 'Proposal Sent', 'Won'];

export default function LeadDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [lead, setLead] = useState<any>(null);
  const [aiScore, setAiScore] = useState<any>(null);

  useEffect(() => {
    const fetchLeadDetails = async () => {
      try {
        const res = await api.get(`/leads/${id}`);
        setLead(res.data);
        fetchAIScore(res.data);
      } catch (err) {
        toast.error('Failed to load lead details');
      }
    };
    if (id) fetchLeadDetails();
  }, [id]);

  const fetchAIScore = async (leadData: any) => {
    try {
      const res = await api.post('/features/ai-score', { leadData });
      setAiScore(res.data);
    } catch (err) {
      console.log('AI score generation failed', err);
    }
  };

  const sendFollowUpEmail = async () => {
    toast.loading('Sending email...', { id: 'email-toast' });
    try {
      const res = await api.post('/features/send-email', {
        to: lead.email,
        subject: `Following up from Smart CRM`,
        text: `Hi ${lead.fullName},\n\nWe would love to discuss how Smart CRM can help ${lead.company}. Let's set up a time to chat.\n\nBest,\nSales Team`
      });
      toast.success('Email sent successfully!', { id: 'email-toast' });
      window.open(res.data.preview, '_blank'); // Open ethereal email preview
    } catch (err) {
      toast.error('Failed to send email', { id: 'email-toast' });
    }
  };

  if (!lead) return <div className="p-8 text-center text-slate-500">Loading lead data...</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center text-sm text-slate-500 mb-2">
        <Button variant="ghost" className="pl-0 hover:text-slate-800 dark:hover:text-slate-200 h-8" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Leads
        </Button>
      </div>

      {/* Deal Progression Tracker */}
      <Card className="mb-6 overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row border-b border-slate-100 dark:border-slate-800">
            {PIPELINE_STAGES.map((stage, index) => {
              const currentStageIndex = PIPELINE_STAGES.indexOf(lead.status);
              let status = 'upcoming';
              if (stage === lead.status) status = 'current';
              if (index < currentStageIndex || lead.status === 'Won') status = 'completed';

              return (
                <div key={stage} className={`flex-1 flex items-center relative py-4 px-4 ${index !== 0 ? 'border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-800' : ''}`}>
                  <div className={`
                    flex items-center justify-center w-6 h-6 rounded-full mr-3 text-xs font-bold transition-colors
                    ${status === 'completed' ? 'bg-green-500 text-white' : 
                      status === 'current' ? 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900/30' : 
                      'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'}
                  `}>
                    {status === 'completed' ? <Check className="w-3.5 h-3.5" /> : index + 1}
                  </div>
                  <span className={`text-sm font-medium ${status === 'current' ? 'text-blue-700 dark:text-blue-400' : status === 'completed' ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'}`}>
                    {stage}
                  </span>
                  {status === 'current' && (
                    <motion.div layoutId="active-stage" className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{lead.fullName}</h2>
          <div className="flex items-center space-x-2 mt-2 text-slate-500 dark:text-slate-400">
            <Building className="h-4 w-4" />
            <span>{lead.company}</span>
            <span className="px-2">•</span>
            <Briefcase className="h-4 w-4" />
            <span>{lead.industry || 'Unknown Industry'}</span>
          </div>
        </div>
        <div className="flex space-x-3">
          <Button onClick={sendFollowUpEmail} className="bg-blue-600 hover:bg-blue-700">
            <Mail className="mr-2 h-4 w-4" /> Email Lead
          </Button>
          <Button variant="outline" className="text-slate-700 dark:text-slate-300">
            <Phone className="mr-2 h-4 w-4" /> Log Call
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          className="md:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="hover:shadow-md transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Email Address</p>
                  <p className="text-slate-800 dark:text-slate-200">{lead.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Phone Number</p>
                  <p className="text-slate-800 dark:text-slate-200">{lead.phone || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Budget</p>
                  <p className="text-slate-800 dark:text-slate-200">${lead.budget ? lead.budget.toLocaleString() : '0'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Created Date</p>
                  <p className="text-slate-800 dark:text-slate-200">{new Date(lead.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-semibold text-slate-800 dark:text-slate-100">Activity Timeline</h3>
                  <Button variant="outline" size="sm" className="h-8 text-xs">Add Note</Button>
                </div>
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
                  {lead.activityLog && lead.activityLog.length > 0 ? (
                    lead.activityLog.slice().reverse().map((log: any, index: number) => {
                      let Icon = MessageSquare;
                      if (log.action.includes('Email')) Icon = Mail;
                      if (log.action.includes('Call')) Icon = Phone;
                      if (log.action.includes('Stage')) Icon = CheckCircle2;
                      if (log.action.includes('Created')) Icon = Sparkles;

                      return (
                        <motion.div 
                          key={index} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + (index * 0.1) }}
                          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                        >
                          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-white dark:bg-slate-800 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${
                            log.action === 'Lead Created' ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : 
                            log.action === 'Stage Changed' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' : 
                            'text-green-500 bg-green-50 dark:bg-green-900/20'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all hover:shadow-md">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{log.action}</h4>
                              <time className="text-xs font-medium text-slate-400 flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {new Date(log.date).toLocaleDateString()}
                              </time>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{log.description}</p>
                          </div>
                        </motion.div>
                      )
                    })
                  ) : (
                    <div className="relative flex items-center justify-center group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 text-slate-400 shadow shrink-0 md:order-1">
                        <Clock className="w-4 h-4" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg">Lead Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">Pipeline Stage</p>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{lead.status}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">Priority</p>
                  <Badge variant="outline" className={lead.priority === 'High' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-slate-50 text-slate-700'}>
                    {lead.priority}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/30 dark:via-purple-950/30 dark:to-pink-950/30 border-indigo-100 dark:border-indigo-900/50 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Brain className="w-24 h-24 text-indigo-500" />
              </div>
              <CardHeader className="relative z-10 pb-2">
                <CardTitle className="text-lg flex items-center text-indigo-900 dark:text-indigo-300">
                  <motion.div 
                    animate={{ rotate: [0, 15, -15, 0] }} 
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  >
                    <Sparkles className="mr-2 h-5 w-5 text-indigo-500" />
                  </motion.div>
                  Smart CRM Copilot
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                {aiScore ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", bounce: 0.4 }}
                    className="space-y-4"
                  >
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs font-semibold text-indigo-600/70 dark:text-indigo-400/70 uppercase tracking-wider mb-1">Conversion Score</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-5xl font-black text-indigo-700 dark:text-indigo-400 leading-none">{aiScore.aiScore}</span>
                          <span className="text-lg text-indigo-500/60 font-semibold">/100</span>
                        </div>
                      </div>
                      <Badge className={aiScore.aiScore > 70 ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}>
                        {aiScore.aiScore > 70 ? 'High Intent' : 'Needs Nurturing'}
                      </Badge>
                    </div>

                    <div className="w-full bg-white/50 dark:bg-slate-900/50 rounded-full h-2.5 overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${aiScore.aiScore}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" 
                      />
                    </div>

                    <div className="bg-white/60 dark:bg-slate-900/60 rounded-lg p-3 mt-4 border border-indigo-50 dark:border-indigo-900/30">
                      <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200 leading-relaxed">
                        <strong className="text-indigo-700 dark:text-indigo-400">Analysis:</strong> {aiScore.prediction}
                      </p>
                    </div>
                    
                    <div className="pt-2">
                      <p className="text-xs font-semibold text-indigo-600/70 dark:text-indigo-400/70 uppercase tracking-wider mb-2">Suggested Next Steps</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm text-indigo-900 dark:text-indigo-200">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                          <span>Send personalized follow-up email mentioning <strong>{lead.company}</strong>'s industry challenges.</span>
                        </li>
                        <li className="flex items-start gap-2 text-sm text-indigo-900 dark:text-indigo-200">
                          <Calendar className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                          <span>Schedule a 15-minute discovery call for next Tuesday.</span>
                        </li>
                      </ul>
                      <Button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all">
                        Execute Copilot Playbook
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    >
                      <Brain className="w-8 h-8 text-indigo-400 mb-3 opacity-50" />
                    </motion.div>
                    <p className="text-sm font-medium text-indigo-600/70 dark:text-indigo-400 flex items-center gap-2">
                      <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        Analyzing lead signals...
                      </motion.span>
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
