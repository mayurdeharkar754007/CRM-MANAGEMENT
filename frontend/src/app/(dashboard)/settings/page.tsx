"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  User, Users, Bell, Shield, Key, Moon, Monitor, Sun, 
  CreditCard, Palette, Globe, CheckCircle2, Copy, 
  Eye, EyeOff, Plus, MoreVertical, Zap, UploadCloud, 
  Download, TerminalSquare, ArrowRight,
  Smartphone, Laptop, ShieldCheck, Mail, Briefcase, MapPin
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

export default function Settings() {
  const [showKey, setShowKey] = useState(false);
  
  const tabContentVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
  };
  
  return (
    <div className="max-w-[1400px] mx-auto space-y-8 pb-20 relative min-h-screen">
      {/* Ambient Background Effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-600/10 dark:bg-violet-600/20 rounded-full blur-[150px] pointer-events-none -z-10 mix-blend-screen" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 relative z-10 pt-4 px-4 xl:px-0">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <User className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Settings</h2>
            <Badge className="bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200/50 dark:border-blue-500/30 backdrop-blur-sm px-3 py-1 text-xs">Enterprise</Badge>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">Manage your workspace settings, developer integrations, and personal preferences in one place.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm rounded-xl h-11 px-5">
            <Download className="mr-2 h-4 w-4" /> Export Data
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" orientation="vertical" className="w-full flex !flex-col lg:!flex-row gap-8 relative z-10 mt-10 px-4 xl:px-0">
        
        {/* LEFT COLUMN: Sidebar Navigation */}
        <div className="w-full lg:w-72 shrink-0">
          <TabsList className="flex !flex-row lg:!flex-col justify-start items-start w-full !h-auto bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl p-3 gap-2 overflow-x-auto lg:overflow-visible sticky top-6 border border-slate-200/60 dark:border-slate-800/60 z-30 shadow-xl shadow-slate-200/20 dark:shadow-black/40 rounded-2xl">
            
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 mt-2 px-3 hidden lg:block w-full">Account</div>
            <TabsTrigger value="profile" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <User className="mr-3 h-4 w-4" /> Profile
            </TabsTrigger>
            <TabsTrigger value="appearance" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <Palette className="mr-3 h-4 w-4" /> Appearance
            </TabsTrigger>
            <TabsTrigger value="notifications" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <Bell className="mr-3 h-4 w-4" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <Shield className="mr-3 h-4 w-4" /> Security
            </TabsTrigger>

            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 mt-6 px-3 hidden lg:block w-full">Organization</div>
            <TabsTrigger value="team" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <Users className="mr-3 h-4 w-4" /> Team Members
            </TabsTrigger>
            <TabsTrigger value="billing" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <CreditCard className="mr-3 h-4 w-4" /> Billing & Plan
            </TabsTrigger>
            
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 mt-6 px-3 hidden lg:block w-full">Developers</div>
            <TabsTrigger value="api" className="w-auto lg:w-full whitespace-nowrap justify-start px-4 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl transition-all font-medium">
              <TerminalSquare className="mr-3 h-4 w-4" /> API & Webhooks
            </TabsTrigger>

            {/* Bottom Profile Mini Card */}
            <div className="mt-8 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 w-full hidden lg:flex items-center gap-3 px-3">
              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 border border-white dark:border-slate-700 overflow-hidden relative">
                <Image src="/profile.jpg.jpeg" alt="Mayur" width={40} height={40} className="h-full w-full object-cover" />
                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-950"></div>
              </div>
              <div className="flex-1 truncate">
                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Mayur Deharkar</p>
                <p className="text-xs text-slate-500 truncate">Owner</p>
              </div>
            </div>
          </TabsList>
        </div>
        
        {/* MAIN CONTENT AREA */}
        <div className="flex-1">
          
          {/* PROFILE TAB */}
          <TabsContent value="profile" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible" className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              
              {/* Center Column: Edit Forms */}
              <div className="xl:col-span-2 space-y-6">
                
                {/* Personal Information Card */}
                <motion.div variants={itemVariants}>
                  <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 overflow-hidden rounded-2xl">
                    <div className="h-32 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 relative overflow-hidden">
                      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                    </div>
                    <CardHeader className="pt-0 relative -top-12 pb-2 px-8">
                      <div className="flex items-end gap-6 mb-2">
                        <div className="h-28 w-28 rounded-2xl border-4 border-white dark:border-slate-950 overflow-hidden relative group cursor-pointer flex-shrink-0 shadow-xl bg-slate-900 rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                          <Image src="/profile.jpg.jpeg" alt="Mayur Deharkar" width={112} height={112} className="h-full w-full object-cover object-[center_25%]" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <span className="text-xs font-medium text-white flex flex-col items-center gap-1">
                              <UploadCloud className="h-4 w-4" /> Update
                            </span>
                          </div>
                        </div>
                        <div className="pb-4">
                          <CardTitle className="text-2xl font-bold">Personal Info</CardTitle>
                          <CardDescription className="mt-1">Update your photo and personal details.</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 px-8 pb-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 relative group">
                          <Label htmlFor="firstName" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">First Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input id="firstName" defaultValue="Mayur" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner" />
                          </div>
                        </div>
                        <div className="space-y-2 relative group">
                          <Label htmlFor="lastName" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Last Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input id="lastName" defaultValue="Deharkar" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner" />
                          </div>
                        </div>
                        <div className="space-y-2 md:col-span-2 relative group">
                          <Label htmlFor="email" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Email Address</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input id="email" type="email" defaultValue="mayurdeharkar48@gmail.com" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Role & Location Card */}
                <motion.div variants={itemVariants}>
                  <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl">
                    <CardHeader className="px-8 pt-8">
                      <CardTitle className="text-lg">Role & Location</CardTitle>
                      <CardDescription>Manage your workspace presence.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 px-8 pb-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 relative group">
                          <Label htmlFor="title" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Job Title</Label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input id="title" defaultValue="Administrator" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner" />
                          </div>
                        </div>
                        <div className="space-y-2 relative group">
                          <Label htmlFor="timezone" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Timezone</Label>
                          <div className="relative">
                            <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <select title="Timezone" aria-label="Timezone" className="pl-10 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200 appearance-none shadow-inner transition-all">
                              <option>Asia/Kolkata (IST)</option>
                              <option>America/New_York (EST)</option>
                              <option>Europe/London (GMT)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800/60 mt-6">
                        <Button variant="ghost" className="rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">Cancel</Button>
                        <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 px-6">Save Changes</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Right Column: Insights & Widgets */}
              <div className="xl:col-span-1 space-y-6">
                
                {/* Profile Completion Widget */}
                <motion.div variants={itemVariants}>
                  <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl shadow-lg rounded-2xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><User className="h-24 w-24" /></div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Profile Completion</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-5">
                        <div className="relative h-16 w-16 flex-shrink-0">
                          <svg className="h-full w-full transform -rotate-90" viewBox="0 0 36 36">
                            <path className="text-slate-200 dark:text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            <path className="text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" strokeDasharray="80, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center font-bold text-sm text-slate-900 dark:text-white">80%</div>
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          Add your phone number to reach 100% and fully secure your account.
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
                
                {/* Connected Devices */}
                <motion.div variants={itemVariants}>
                  <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl shadow-lg rounded-2xl">
                    <CardHeader className="pb-4 border-b border-slate-100 dark:border-slate-800/60">
                      <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2"><Smartphone className="h-4 w-4"/> Recent Devices</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-5">
                      <div className="flex justify-between items-center group cursor-pointer">
                        <div className="flex gap-3 items-center">
                          <div className="bg-blue-100 dark:bg-blue-900/30 p-2.5 rounded-xl border border-blue-200 dark:border-blue-800 group-hover:scale-110 transition-transform"><Laptop className="h-4 w-4 text-blue-600 dark:text-blue-400" /></div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">MacBook Pro 16&quot;</p>
                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" /> San Francisco, CA</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-[10px] text-emerald-500 border-emerald-200 dark:border-emerald-800/50 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer group">
                        <div className="flex gap-3 items-center">
                          <div className="bg-slate-100 dark:bg-slate-800/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform"><Smartphone className="h-4 w-4 text-slate-600 dark:text-slate-400" /></div>
                          <div>
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">iPhone 14 Pro</p>
                            <p className="text-xs text-slate-500 mt-0.5">2 hours ago</p>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" className="w-full text-xs text-blue-600 dark:text-blue-400 h-8 mt-2">View All Devices <ArrowRight className="h-3 w-3 ml-1" /></Button>
                    </CardContent>
                  </Card>
                </motion.div>
                
                {/* Security Score */}
                <motion.div variants={itemVariants}>
                  <Card className="border-slate-200/60 dark:border-slate-800/60 bg-gradient-to-br from-white/40 to-white/10 dark:from-slate-950/40 dark:to-slate-900/10 backdrop-blur-xl shadow-lg rounded-2xl border-t-emerald-400/50">
                    <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800/60">
                      <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Security Health</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-5">
                      <div className="flex items-center gap-5 mb-2">
                        <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-emerald-600 drop-shadow-sm">A+</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          Your account security is excellent. 2FA is active.
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

            </motion.div>
          </TabsContent>

          {/* APPEARANCE TAB */}
          <TabsContent value="appearance" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible">
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl">
                <CardHeader className="px-8 pt-8">
                  <CardTitle className="text-xl">Appearance</CardTitle>
                  <CardDescription>Customize how Smart CRM looks on your device.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 px-8 pb-8">
                  
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Theme Preference</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Light Theme */}
                      <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all group bg-white dark:bg-slate-900">
                        <div className="bg-slate-100 rounded-xl p-3 mb-4 border border-slate-200 h-28 flex flex-col gap-2 relative overflow-hidden group-hover:border-blue-300 transition-colors">
                          <div className="w-full bg-white h-4 rounded shadow-sm"></div>
                          <div className="w-2/3 bg-white h-4 rounded shadow-sm"></div>
                          <div className="w-full bg-blue-100 h-8 rounded mt-auto border border-blue-200"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold flex items-center gap-2"><Sun className="h-4 w-4 text-orange-500" /> Light</span>
                          <div className="h-5 w-5 rounded-full border-2 border-slate-300"></div>
                        </div>
                      </motion.div>

                      {/* Dark Theme */}
                      <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="border-2 border-blue-500 shadow-lg shadow-blue-500/20 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl p-5 cursor-pointer transition-all relative">
                        <div className="absolute top-3 right-3"><CheckCircle2 className="h-5 w-5 text-blue-500 fill-blue-100 dark:fill-blue-900" /></div>
                        <div className="bg-slate-900 rounded-xl p-3 mb-4 border border-slate-700 h-28 flex flex-col gap-2 relative overflow-hidden">
                          <div className="w-full bg-slate-800 h-4 rounded shadow-sm"></div>
                          <div className="w-2/3 bg-slate-800 h-4 rounded shadow-sm"></div>
                          <div className="w-full bg-blue-900/50 h-8 rounded mt-auto border border-blue-800"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold flex items-center gap-2"><Moon className="h-4 w-4 text-blue-500" /> Dark</span>
                          <div className="h-5 w-5 rounded-full border-4 border-blue-500 bg-white"></div>
                        </div>
                      </motion.div>

                      {/* System Theme */}
                      <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all group bg-white dark:bg-slate-900">
                        <div className="bg-gradient-to-br from-slate-100 to-slate-900 rounded-xl p-3 mb-4 border border-slate-200 dark:border-slate-700 h-28 flex flex-col gap-2 relative overflow-hidden group-hover:border-blue-300 transition-colors">
                          <div className="w-full bg-white/50 dark:bg-black/50 h-4 rounded backdrop-blur-sm"></div>
                          <div className="w-2/3 bg-white/50 dark:bg-black/50 h-4 rounded backdrop-blur-sm"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold flex items-center gap-2"><Monitor className="h-4 w-4 text-slate-500" /> System</span>
                          <div className="h-5 w-5 rounded-full border-2 border-slate-300"></div>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-5">Sidebar Layout</h3>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-blue-500 transition-colors">
                        <input type="radio" id="expanded" name="sidebar" className="text-blue-600 focus:ring-blue-500 h-5 w-5 cursor-pointer" defaultChecked />
                        <label htmlFor="expanded" className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">Expanded (Default)</label>
                      </div>
                      <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-blue-500 transition-colors">
                        <input type="radio" id="collapsed" name="sidebar" className="text-blue-600 focus:ring-blue-500 h-5 w-5 cursor-pointer" />
                        <label htmlFor="collapsed" className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">Collapsed</label>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* TEAM TAB */}
          <TabsContent value="team" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible">
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-6 px-8 pt-8">
                  <div>
                    <CardTitle className="text-xl">Team Members</CardTitle>
                    <CardDescription className="mt-1">Manage access and roles for your workspace.</CardDescription>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 transition-all h-10 px-5 rounded-xl">
                    <Plus className="mr-2 h-4 w-4" /> Invite Member
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-200/60 dark:border-slate-800/60">
                        <tr>
                          <th className="px-8 py-4">User</th>
                          <th className="px-8 py-4">Role</th>
                          <th className="px-8 py-4 hidden sm:table-cell">Status</th>
                          <th className="px-8 py-4 hidden sm:table-cell">Last Active</th>
                          <th className="px-8 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                        {[
                          { name: "Mayur Deharkar", role: "Owner", email: "mayurdeharkar48@gmail.com", status: "Active", lastActive: "Just now", badge: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/50" },
                          { name: "Sarah Connor", role: "Admin", email: "sarah@smartcrm.com", status: "Active", lastActive: "2 hours ago", badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50" },
                          { name: "John Smith", role: "Sales Rep", email: "john@smartcrm.com", status: "Active", lastActive: "Yesterday", badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700" },
                          { name: "Alex Johnson", role: "Viewer", email: "alex@smartcrm.com", status: "Pending", lastActive: "Never", badge: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border border-orange-200 dark:border-orange-800/50" }
                        ].map((user, i) => (
                          <motion.tr variants={itemVariants} key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors group">
                            <td className="px-8 py-4">
                              <div className="flex items-center gap-4">
                                {i === 0 ? (
                                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm group-hover:scale-105 transition-transform">
                                    <Image src="/profile.jpg.jpeg" alt={user.name} width={40} height={40} className="h-full w-full object-cover object-[center_25%]" />
                                  </div>
                                ) : (
                                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border-2 border-white dark:border-slate-800 shadow-sm flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 group-hover:scale-105 transition-transform">
                                    {user.name.charAt(0)}
                                  </div>
                                )}
                                <div>
                                  <p className="font-bold text-slate-900 dark:text-slate-100">{user.name}</p>
                                  <p className="text-xs text-slate-500 mt-0.5">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-4">
                              <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${user.badge}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-8 py-4 hidden sm:table-cell">
                              <div className="flex items-center gap-2">
                                <div className={`h-2 w-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]'}`}></div>
                                <span className="text-slate-600 dark:text-slate-400 font-medium">{user.status}</span>
                              </div>
                            </td>
                            <td className="px-8 py-4 text-slate-500 font-medium hidden sm:table-cell">{user.lastActive}</td>
                            <td className="px-8 py-4 text-right">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* BILLING TAB */}
          <TabsContent value="billing" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible" className="space-y-6">
              
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 relative overflow-hidden rounded-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] dark:opacity-[0.08] pointer-events-none transform scale-150 translate-x-1/4 -translate-y-1/4">
                  <Zap className="h-64 w-64 text-blue-600" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-violet-500/5 pointer-events-none"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                    <div>
                      <Badge className="bg-blue-500 text-white border-0 mb-4 px-3 py-1 text-xs font-bold tracking-widest uppercase shadow-lg shadow-blue-500/30">Current Plan</Badge>
                      <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Enterprise Edition</h3>
                      <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Billed $299/month on the 1st of every month.</p>
                    </div>
                    <Button variant="outline" className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-xl h-11 px-6 shadow-sm transition-all">
                      Manage Subscription
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-slate-200/60 dark:border-slate-800/60 pt-8">
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Active Users</span>
                        <span className="text-slate-500 font-medium">4 / 10 seats</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[40%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Storage Usage</span>
                        <span className="text-slate-500 font-medium">45GB / 100GB</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                        <div className="h-full bg-gradient-to-r from-violet-500 to-purple-500 w-[45%] rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-lg rounded-2xl">
                <CardHeader className="px-8 pt-8">
                  <CardTitle className="text-lg">Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <div className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-5">
                      <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                        <CreditCard className="h-6 w-6 text-slate-600 dark:text-slate-400" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">Visa ending in **** 4242</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Expires 12/2028</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg">Update</Button>
                  </div>
                </CardContent>
              </Card>

            </motion.div>
          </TabsContent>

          {/* API KEYS TAB */}
          <TabsContent value="api" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible" className="space-y-6">
              
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between px-8 pt-8 border-b border-slate-100 dark:border-slate-800/60 pb-6 mb-6">
                  <div>
                    <CardTitle className="text-xl">API Keys</CardTitle>
                    <CardDescription className="mt-1">Connect your custom tools via our REST API.</CardDescription>
                  </div>
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 shadow-lg shadow-black/10 dark:shadow-white/10 transition-all h-10 px-5 rounded-xl">
                    <Key className="mr-2 h-4 w-4" /> Generate Key
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4 px-8 pb-8">
                  <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-900 dark:text-slate-100">Production Key</span>
                        <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800 text-[10px] uppercase tracking-widest font-bold">Active</Badge>
                      </div>
                      <span className="text-xs font-medium text-slate-500">Created Mar 12, 2026</span>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <div className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 text-sm font-mono text-slate-700 dark:text-slate-300 flex items-center justify-between overflow-hidden shadow-inner">
                        <span>{showKey ? 'YOUR_API_KEY_HERE' : 'sk_live_••••••••••••••••••••••••••••••••'}</span>
                        <div className="flex gap-1 ml-4">
                          <button title="Toggle API Key visibility" aria-label="Toggle API Key visibility" onClick={() => setShowKey(!showKey)} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm rounded-md text-slate-400 transition-all">
                            {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                          <button title="Copy API Key" aria-label="Copy API Key" className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm rounded-md text-slate-400 transition-all">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl border border-slate-200/50 dark:border-slate-800/50 opacity-60 grayscale hover:grayscale-0 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-900 dark:text-slate-100">Development Key</span>
                        <Badge variant="outline" className="text-slate-500 border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 text-[10px] uppercase tracking-widest font-bold">Revoked</Badge>
                      </div>
                      <span className="text-xs font-medium text-slate-500">Revoked Jan 05, 2026</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </motion.div>
          </TabsContent>

          {/* NOTIFICATIONS TAB */}
          <TabsContent value="notifications" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible">
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl">
                <CardHeader className="px-8 pt-8">
                  <CardTitle className="text-xl">Notification Preferences</CardTitle>
                  <CardDescription>Control how and when you are alerted.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 px-8 pb-8">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-6">
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200 text-base mb-1">Email Digest</div>
                      <div className="text-sm text-slate-500 font-medium max-w-sm">Receive a daily summary of new leads, tasks, and team activity.</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" title="Email Digest" aria-label="Email Digest" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-6">
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200 text-base mb-1">Deal Won Alerts</div>
                      <div className="text-sm text-slate-500 font-medium max-w-sm">Instant push notifications when a deal is moved to Closed Won.</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" title="Deal Won Alerts" aria-label="Deal Won Alerts" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200 text-base mb-1">Marketing Updates</div>
                      <div className="text-sm text-slate-500 font-medium max-w-sm">Occasional emails about new features and product updates.</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" title="Marketing Updates" aria-label="Marketing Updates" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* SECURITY TAB */}
          <TabsContent value="security" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <motion.div variants={tabContentVariants} initial="hidden" animate="visible" className="space-y-6">
              <Card className="border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-slate-200/10 dark:shadow-black/20 rounded-2xl">
                <CardHeader className="px-8 pt-8">
                  <CardTitle className="text-xl">Security & Passwords</CardTitle>
                  <CardDescription>Manage your password and security measures.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 px-8 pb-8">
                  <div className="space-y-5">
                    <div className="space-y-2 relative group">
                      <Label htmlFor="current-pass" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Current Password</Label>
                      <div className="relative">
                        <Key className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        <Input id="current-pass" type="password" placeholder="••••••••" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner max-w-md" />
                      </div>
                    </div>
                    <div className="space-y-2 relative group">
                      <Label htmlFor="new-pass" className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">New Password</Label>
                      <div className="relative">
                        <Key className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        <Input id="new-pass" type="password" placeholder="••••••••" className="pl-10 h-11 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-inner max-w-md" />
                      </div>
                    </div>
                    <Button className="mt-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 px-6 h-10">Update Password</Button>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-8 mt-4">
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200 text-lg flex items-center gap-3">
                        Two-Factor Authentication
                        <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800 text-[10px] uppercase tracking-widest font-bold px-2 py-0.5">Enabled</Badge>
                      </div>
                      <div className="text-sm font-medium text-slate-500 mt-2 max-w-md">Your account is secured via an authenticator app. Recovery codes are available.</div>
                    </div>
                    <Button variant="outline" className="rounded-xl border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 shadow-sm h-10 px-5">
                      Manage 2FA
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

        </div>
      </Tabs>
    </div>
  );
}
