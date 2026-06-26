"use client";

import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, DollarSign, Target, TrendingUp, BarChart4, Wallet, Sparkles, ChevronRight, ChevronLeft, GripHorizontal, X, Download, Plus, MousePointer2, Calendar, Timer } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, ComposedChart, PieChart, Pie, Cell } from 'recharts';
import api from '@/lib/api';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { SkeletonLoader } from '@/components/Skeleton';
import { useTheme } from 'next-themes';
import { io } from 'socket.io-client';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

// 1. AI Predictive Cone Data
function AnimatedNumber({ value, prefix = '' }: { value: number, prefix?: string }) {
  const spring = useSpring(0, { mass: 1, stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => 
    `${prefix}${Math.round(current).toLocaleString()}`
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
}

export default function Dashboard() {
  const { theme } = useTheme();
  const [leads, setLeads] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [drilldown, setDrilldown] = useState<{ stage: string, data: any[] } | null>(null);
  const [insightIndex, setInsightIndex] = useState(0);
  
  // 2. Global Date Filter State
  const [dateFilter, setDateFilter] = useState('Last 30 Days');
  
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalRevenue: 0,
    activePipeline: 0,
    winRate: 0,
    avgDealSize: 0,
    salesVelocity: 0,
    trends: {
      totalLeads: '+12%',
      totalRevenue: '+8.4%',
      activePipeline: '-2.1%',
      winRate: '+1.2%',
      avgDealSize: '+4.5%',
      salesVelocity: '-12%'
    },
    sparklines: {
      revenue: [10, 15, 8, 20, 18, 25, 30],
      leads: [5, 8, 12, 10, 15, 20, 24],
      pipeline: [50, 45, 60, 55, 70, 65, 80],
      winRate: [20, 22, 21, 24, 25, 27, 28],
      avgDealSize: [12, 11, 14, 13, 15, 14, 16],
      salesVelocity: [30, 28, 26, 27, 25, 23, 21]
    }
  });

  // 4. Customizable Widget Store
  const [widgetOrder, setWidgetOrder] = useState(['revenue', 'tasks', 'activity', 'changelog', 'sources', 'meetings']);
  const [showWidgetStore, setShowWidgetStore] = useState(false);

  const insights = [
    "🚨 Sarah Connor's deal ($45k) has been in 'Proposal Sent' for 14 days. Click to follow up.",
    "✨ You usually close 'High Priority' leads on Tuesdays. You have 2 pending today.",
    "📈 Your win rate increased by 2.4% this month. Great job!"
  ];

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setIsLoading(true);
        
        // Fetch real AI Forecast
        try {
          const forecastRes = await api.get('/features/ai-forecast');
          setChartData(forecastRes.data);
        } catch (e) {
          // If forecast fails, set basic mock chart data
          setChartData([
            { name: 'Jan', revenue: 4000 },
            { name: 'Feb', revenue: 3000 },
            { name: 'Mar', revenue: 2000 },
            { name: 'Apr', revenue: 2780 },
            { name: 'May', revenue: 1890 },
            { name: 'Jun', revenue: 2390 },
            { name: 'Jul', revenue: 3490 },
            { name: 'Aug', revenue: null, projected: 3800, lowerBound: 3200, upperBound: 4500 },
            { name: 'Sep', revenue: null, projected: 4200, lowerBound: 3300, upperBound: 5200 },
            { name: 'Oct', revenue: null, projected: 4800, lowerBound: 3500, upperBound: 6000 },
          ]);
        }

        const res = await api.get('/leads');
        setLeads(res.data);
        calculateStats(res.data, dateFilter);
      } catch (err) {
        const mockData = [
          { _id: '1', fullName: 'John Smith', company: 'Acme Corp', status: 'New Lead', budget: 5000 },
          { _id: '2', fullName: 'Jane Doe', company: 'Globex', status: 'Contacted', budget: 8000 },
          { _id: '3', fullName: 'Michael Scott', company: 'Dunder Mifflin', status: 'Qualified', budget: 25000 },
          { _id: '4', fullName: 'Sarah Connor', company: 'Cyberdyne', status: 'Proposal Sent', budget: 45000 },
          { _id: '5', fullName: 'Bruce Wayne', company: 'Wayne Enterprises', status: 'Won', budget: 500000 },
          { _id: '6', fullName: 'Tony Stark', company: 'Stark Industries', status: 'Qualified', budget: 150000 },
          { _id: '7', fullName: 'Diana Prince', company: 'Themyscira LLC', status: 'New Lead', budget: 12000 },
        ];
        setLeads(mockData);
        calculateStats(mockData, dateFilter);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeads();
  }, [dateFilter]); // Recalculate when date filter changes

  const calculateStats = (data: any[], filter: string) => {
    // Mock date filter logic (just scales numbers slightly for demo effect)
    const multiplier = filter === 'Last 7 Days' ? 0.3 : filter === 'Last Quarter' ? 2.5 : 1;
    
    const wonLeads = data.filter(l => l.status === 'Won');
    const activeLeads = data.filter(l => l.status !== 'Won');
    const totalRev = wonLeads.reduce((acc, l) => acc + (l.budget || 0), 0) * multiplier;
    const pipelineVal = activeLeads.reduce((acc, l) => acc + (l.budget || 0), 0) * multiplier;
    const winR = data.length > 0 ? (wonLeads.length / data.length) * 100 : 0;
    const avgDeal = wonLeads.length > 0 ? totalRev / wonLeads.length : 0;
    const velocity = 24; // Mock velocity metric

    setStats(prev => ({
      ...prev,
      totalLeads: Math.floor(data.length * multiplier),
      totalRevenue: totalRev,
      activePipeline: pipelineVal,
      winRate: winR,
      avgDealSize: avgDeal,
      salesVelocity: velocity
    }));
  };

  // 3. Export to CSV functionality
  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Company", "Status", "Budget"];
    const csvContent = [
      headers.join(","),
      ...leads.map(l => `"${l._id}","${l.fullName}","${l.company}","${l.status}","${l.budget || 0}"`)
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `crm_export_${dateFilter.replace(/ /g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle printing/PDF export
  const handleExportPDF = () => {
    window.print(); // Triggers browser native PDF generator
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;
    const items = Array.from(widgetOrder);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setWidgetOrder(items);
  };

  const isDark = theme === 'dark';
  const chartColors = {
    revenue: isDark ? '#3b82f6' : '#2563eb', // Blue
    projected: isDark ? '#10b981' : '#059669', // Green
    cone: isDark ? '#10b98122' : '#05966922', // Very transparent green
    grid: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#94a3b8' : '#64748b'
  };

  const barData = [
    { stage: 'New', value: leads.filter(l => l.status === 'New Lead').reduce((acc, l) => acc + (l.budget||0), 0), data: leads.filter(l => l.status === 'New Lead') },
    { stage: 'Contacted', value: leads.filter(l => l.status === 'Contacted').reduce((acc, l) => acc + (l.budget||0), 0), data: leads.filter(l => l.status === 'Contacted') },
    { stage: 'Qualified', value: leads.filter(l => l.status === 'Qualified').reduce((acc, l) => acc + (l.budget||0), 0), data: leads.filter(l => l.status === 'Qualified') },
    { stage: 'Proposal', value: leads.filter(l => l.status === 'Proposal Sent').reduce((acc, l) => acc + (l.budget||0), 0), data: leads.filter(l => l.status === 'Proposal Sent') },
  ];

  const PIE_COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
  const sourceData = [
    { name: 'Organic', value: 400 },
    { name: 'Referral', value: 300 },
    { name: 'Social', value: 300 },
    { name: 'Direct', value: 200 },
  ];

  return (
    <div className="space-y-6 pb-8 relative dashboard-container">
      {/* Dynamic Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-lg"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
              Good Morning, Admin <Sparkles className="h-6 w-6 text-yellow-300" />
            </h2>
            <p className="text-blue-100 max-w-xl">
              You have <span className="font-bold text-white">{stats.totalLeads} active leads</span> in the selected timeframe.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {/* 3. Export Buttons */}
            <button onClick={handleExportCSV} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 transition-colors">
              <Download className="h-4 w-4" /> CSV
            </button>
            <button onClick={handleExportPDF} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 transition-colors">
              <Download className="h-4 w-4" /> PDF
            </button>

            {/* 2. Global Date Filter */}
            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-white outline-none cursor-pointer focus:bg-white/20 transition-colors appearance-none"
            >
              <option className="text-slate-900" value="Last 7 Days">Last 7 Days</option>
              <option className="text-slate-900" value="Last 30 Days">Last 30 Days</option>
              <option className="text-slate-900" value="Last Quarter">Last Quarter</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* AI Insights Carousel */}
      <Card className="bg-slate-900 text-white overflow-hidden border-0 shadow-xl relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 mix-blend-multiply" />
        <CardContent className="p-4 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
              <Sparkles className="h-5 w-5 text-yellow-300" />
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={insightIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-medium text-sm md:text-base"
              >
                {insights[insightIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setInsightIndex(prev => (prev === 0 ? insights.length - 1 : prev - 1))} className="p-1 hover:bg-white/20 rounded-full transition-colors"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => setInsightIndex(prev => (prev === insights.length - 1 ? 0 : prev + 1))} className="p-1 hover:bg-white/20 rounded-full transition-colors"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </CardContent>
      </Card>

      {/* Premium Odometer KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {isLoading ? (
          <SkeletonLoader count={6} className="h-36 rounded-2xl" />
        ) : (
          [
            { title: "Total Won Revenue", icon: <Wallet className="h-4 w-4" />, value: stats.totalRevenue, prefix: "$", trendText: stats.trends.totalRevenue, trendColor: "text-emerald-500 bg-emerald-500/10", data: stats.sparklines.revenue, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-emerald-500/20 hover:border-emerald-500/50", iconBg: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400" },
            { title: "Projected Pipeline", icon: <DollarSign className="h-4 w-4" />, value: stats.activePipeline, prefix: "$", trendText: stats.trends.activePipeline, trendColor: "text-rose-500 bg-rose-500/10", data: stats.sparklines.pipeline, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-blue-500/20 hover:border-blue-500/50", iconBg: "bg-blue-500/20 text-blue-600 dark:text-blue-400" },
            { title: "Active Leads", icon: <Users className="h-4 w-4" />, value: stats.totalLeads, prefix: "", trendText: stats.trends.totalLeads, trendColor: "text-emerald-500 bg-emerald-500/10", data: stats.sparklines.leads, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-purple-500/20 hover:border-purple-500/50", iconBg: "bg-purple-500/20 text-purple-600 dark:text-purple-400" },
            { title: "Win Rate", icon: <Target className="h-4 w-4" />, value: stats.winRate, prefix: "", suffix: "%", trendText: stats.trends.winRate, trendColor: "text-emerald-500 bg-emerald-500/10", data: stats.sparklines.winRate, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-amber-500/20 hover:border-amber-500/50", iconBg: "bg-amber-500/20 text-amber-600 dark:text-amber-400" },
            { title: "Avg Deal Size", icon: <TrendingUp className="h-4 w-4" />, value: stats.avgDealSize, prefix: "$", trendText: stats.trends.avgDealSize, trendColor: "text-emerald-500 bg-emerald-500/10", data: stats.sparklines.avgDealSize, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-indigo-500/20 hover:border-indigo-500/50", iconBg: "bg-indigo-500/20 text-indigo-600 dark:text-indigo-400" },
            { title: "Sales Velocity", icon: <Timer className="h-4 w-4" />, value: stats.salesVelocity, prefix: "", suffix: "d", trendText: stats.trends.salesVelocity, trendColor: "text-emerald-500 bg-emerald-500/10", data: stats.sparklines.salesVelocity, bg: "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl", border: "border-orange-500/20 hover:border-orange-500/50", iconBg: "bg-orange-500/20 text-orange-600 dark:text-orange-400" }
          ].map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }} whileHover={{ y: -5 }}>
              <Card className={`${card.bg} border ${card.border} shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group rounded-2xl`}>
                {/* Glassmorphism gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-10 transition duration-500"></div>

                <CardContent className="p-5 relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-xl ${card.iconBg}`}>
                        {card.icon}
                      </div>
                      <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">{card.title}</CardTitle>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-[10px] font-bold ${card.trendColor}`}>
                      {card.trendText}
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center tracking-tight">
                        <AnimatedNumber value={card.value} prefix={card.prefix} />{card.suffix}
                        {i === 0 && <span className="ml-2 h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" title="Live sync active" />}
                      </div>
                    </div>
                    
                    {/* Mini Sparkline */}
                    <div className="h-10 w-24 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={card.data.map((val, idx) => ({ name: idx, value: val }))}>
                          <defs>
                            <linearGradient id={`color-${i}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={isDark ? '#cbd5e1' : '#64748b'} stopOpacity={0.3}/>
                              <stop offset="95%" stopColor={isDark ? '#cbd5e1' : '#64748b'} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="value" stroke={isDark ? '#cbd5e1' : '#64748b'} strokeWidth={2} fillOpacity={1} fill={`url(#color-${i})`} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-7 mt-6">
        <motion.div className="col-span-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="h-full dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg text-slate-800 dark:text-slate-100">AI Predictive Forecast</CardTitle>
                <p className="text-xs text-slate-500 mt-1">Showing historical data and predictive upper/lower cone bounds.</p>
              </div>
            </CardHeader>
            <CardContent className="h-[350px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                {/* 1. Composed Chart with Predictive Cone Area */}
                <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" stroke={chartColors.text} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={chartColors.text} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                  <Tooltip contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#fff', borderRadius: '8px', border: `1px solid ${chartColors.grid}`, color: isDark ? '#f8fafc' : '#0f172a' }} />
                  <Legend />
                  
                  {/* Historical Revenue Line */}
                  <Area type="monotone" dataKey="revenue" name="Actual Revenue" stroke={chartColors.revenue} strokeWidth={3} fillOpacity={0.2} fill={chartColors.revenue} />
                  
                  {/* Predictive Core Line */}
                  <Area type="monotone" dataKey="projected" name="AI Projected" stroke={chartColors.projected} strokeWidth={3} strokeDasharray="5 5" fill="none" />
                  
                  {/* The Cone Area (Difference between upper and lower bounds) */}
                  <Area type="monotone" dataKey="upperBound" stroke="none" fill={chartColors.cone} name="Upper Bound Projection" />
                  <Area type="monotone" dataKey="lowerBound" stroke="none" fill={isDark ? '#0f172a' : '#ffffff'} name="Lower Bound Baseline" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div className="col-span-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="h-full dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Top Pending Opportunities</CardTitle>
              {/* 4. Widget Library Button */}
              <button 
                onClick={() => setShowWidgetStore(true)}
                className="text-xs flex items-center gap-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-full transition-colors"
              >
                <Plus className="h-3 w-3" /> Add Widget
              </button>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pr-2">
               <div className="space-y-4">
                 {leads.filter(l => l.status !== 'Won').sort((a, b) => (b.budget || 0) - (a.budget || 0)).slice(0, 5).map((lead) => (
                   <div key={lead._id} className="p-4 rounded-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800/50 flex items-center justify-between hover:border-blue-200 dark:hover:border-blue-800 transition-colors cursor-pointer hover:shadow-md group">
                     <div>
                       <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 transition-colors">{lead.fullName}</p>
                       <p className="text-xs text-slate-500 dark:text-slate-400">{lead.company} • {lead.status}</p>
                     </div>
                     <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                       ${lead.budget ? lead.budget.toLocaleString() : '0'}
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Draggable Bottom Grid */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="widgets" direction="horizontal">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="grid gap-6 lg:grid-cols-3 mt-6 items-stretch">
              {widgetOrder.map((widgetId, index) => (
                <Draggable key={widgetId} draggableId={widgetId} index={index}>
                  {(provided, snapshot) => (
                    <div ref={provided.innerRef} {...provided.draggableProps} className={`h-full ${snapshot.isDragging ? 'z-50 shadow-2xl scale-105' : ''}`}>
                      {widgetId === 'revenue' && (
                        <Card className="dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col relative group">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader>
                            <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Revenue by Stage</CardTitle>
                          </CardHeader>
                          <CardContent className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} /><XAxis dataKey="stage" stroke={chartColors.text} fontSize={11} tickLine={false} axisLine={false} /><YAxis stroke={chartColors.text} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} /><Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#fff', borderRadius: '8px', border: `1px solid ${chartColors.grid}`, color: isDark ? '#f8fafc' : '#0f172a' }} /><Bar dataKey="value" fill={chartColors.revenue} radius={[4, 4, 0, 0]} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={(data: any) => setDrilldown({ stage: data.stage, data: barData.find(b => b.stage === data.stage)?.data || [] })} /></BarChart></ResponsiveContainer></CardContent>
                        </Card>
                      )}
                      {widgetId === 'tasks' && (
                        <Card className="dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col relative group">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader><CardTitle className="text-lg text-slate-800 dark:text-slate-100">Daily Tasks</CardTitle></CardHeader>
                          <CardContent className="flex-1"><div className="space-y-4">{[{ text: 'Follow up with Stark Industries', time: '10:00 AM', done: false },{ text: 'Send proposal to Wayne Ent.', time: '1:30 PM', done: false },{ text: 'Call Acme Corp', time: 'Yesterday', done: true }].map((task, i) => (<div key={i} className="flex items-start gap-3"><div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center ${task.done ? 'bg-green-500 border-green-500' : 'border-slate-300'}`}>{task.done && <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}</div><div className={task.done ? 'opacity-50 line-through' : ''}><p className="text-sm font-medium">{task.text}</p><p className="text-xs text-slate-500">{task.time}</p></div></div>))}</div></CardContent>
                        </Card>
                      )}
                      {widgetId === 'activity' && (
                        <Card className="dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col relative group">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader><CardTitle className="text-lg text-slate-800 dark:text-slate-100">Recent Activity</CardTitle></CardHeader>
                          <CardContent className="flex-1 relative"><div className="space-y-6">{[{ action: 'Lead Won', target: 'Bruce Wayne', user: 'You', color: 'bg-green-500' },{ action: 'Proposal Sent', target: 'Peter Parker', user: 'Sarah', color: 'bg-blue-500' }].map((log, i) => (<div key={i} className="flex items-start gap-4"><div className={`h-3 w-3 mt-1.5 rounded-full ${log.color}`} /><div><p className="text-sm"><span className="font-semibold">{log.user}</span> • {log.action}</p></div></div>))}</div></CardContent>
                        </Card>
                      )}
                      {widgetId === 'leaderboard' && (
                        <Card className="dark:bg-slate-900 border-amber-200 dark:border-amber-900 h-full flex flex-col relative group bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/20 dark:to-slate-900">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader><CardTitle className="text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">👑 Team Leaderboard</CardTitle></CardHeader>
                          <CardContent className="flex-1 relative"><div className="space-y-4">{[{ name: 'Mayur (You)', score: '$500k', rank: 1 },{ name: 'Sarah', score: '$350k', rank: 2 },{ name: 'Mike', score: '$120k', rank: 3 }].map((user, i) => (<div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm"><div className="flex items-center gap-3"><span className="font-bold text-amber-500">#{user.rank}</span><p className="text-sm font-semibold">{user.name}</p></div><div className="text-sm font-bold text-green-600">{user.score}</div></div>))}</div></CardContent>
                        </Card>
                      )}
                      {widgetId === 'changelog' && (
                        <Card className="dark:bg-slate-900 border-indigo-200 dark:border-indigo-900 h-full flex flex-col relative group bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-slate-900 max-h-[400px]">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader className="pb-3"><CardTitle className="text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">🚀 App Changelog</CardTitle></CardHeader>
                          <CardContent className="flex-1 relative overflow-y-auto pr-2">
                            <div className="space-y-0">
                              {[
                                { version: 'v1.4', date: 'Today', changes: ['Interactive Drag-and-Drop Kanban Board', 'Global Account Name Update'] },
                                { version: 'v1.3', date: 'Yesterday', changes: ['Predictive AI Forecasting Cone', 'Global Date Filters', 'Customizable Dashboard Widgets'] },
                                { version: 'v1.2', date: 'Last Week', changes: ['Fixed Recharts Dashboard Type Errors', 'Added Multi-format (PDF/CSV) Reporting'] },
                                { version: 'v1.1', date: '2 Weeks Ago', changes: ['Initial MERN Stack Setup', 'Docker Compose Integration'] }
                              ].map((log, i, arr) => (
                                <div key={i} className="flex gap-3 relative">
                                  <div className="flex flex-col items-center">
                                    <div className="h-2.5 w-2.5 rounded-full bg-indigo-500 mt-1.5" />
                                    {i !== arr.length - 1 && <div className="w-px h-full bg-slate-200 dark:bg-slate-700 my-1" />}
                                  </div>
                                  <div className="pb-4">
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-sm font-bold text-indigo-700 dark:text-indigo-400">{log.version}</span>
                                      <span className="text-xs text-slate-500">{log.date}</span>
                                    </div>
                                    <ul className="mt-1 space-y-1">
                                      {log.changes.map((change, j) => (
                                        <li key={j} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-1">
                                          <span className="text-indigo-500">•</span> {change}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                      {widgetId === 'sources' && (
                        <Card className="dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col relative group">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity z-10"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader><CardTitle className="text-lg text-slate-800 dark:text-slate-100">Lead Sources</CardTitle></CardHeader>
                          <CardContent className="h-[250px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie data={sourceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
                                  {sourceData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#fff', borderRadius: '8px', border: 'none', color: isDark ? '#f8fafc' : '#0f172a' }} />
                                <Legend verticalAlign="bottom" height={36}/>
                              </PieChart>
                            </ResponsiveContainer>
                          </CardContent>
                        </Card>
                      )}
                      {widgetId === 'meetings' && (
                        <Card className="dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col relative group">
                          <div {...provided.dragHandleProps} className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 cursor-grab text-slate-400 hover:text-blue-500 transition-opacity"><GripHorizontal className="h-5 w-5" /></div>
                          <CardHeader><CardTitle className="text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2"><Calendar className="h-5 w-5 text-blue-500"/> Upcoming Meetings</CardTitle></CardHeader>
                          <CardContent className="flex-1 overflow-y-auto pr-2">
                            <div className="space-y-4">
                              {[{ title: 'Product Demo - Acme Corp', time: 'Today, 2:00 PM', type: 'Zoom' }, { title: 'Discovery Call - Globex', time: 'Tomorrow, 10:30 AM', type: 'Phone' }, { title: 'Pricing Review - Wayne Ent', time: 'Nov 12, 1:00 PM', type: 'Google Meet' }].map((mtg, i) => (
                                <div key={i} className="flex flex-col p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                                  <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{mtg.title}</h4>
                                  <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs text-slate-500 font-medium">{mtg.time}</span>
                                    <span className="text-[10px] font-bold bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded">{mtg.type}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Drilldown Modal */}
      <AnimatePresence>
        {drilldown && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrilldown(null)} className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-end">
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} onClick={e => e.stopPropagation()} className="w-full max-w-md h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between"><h3 className="font-bold text-xl">{drilldown.stage} Deals</h3><button onClick={() => setDrilldown(null)}><X className="h-4 w-4" /></button></div>
              <div className="p-6 overflow-y-auto space-y-4">{drilldown.data.map((lead: any) => (<div key={lead._id} className="p-4 border rounded-xl"><p className="font-semibold">{lead.fullName}</p><p className="text-sm">{lead.company}</p><div className="mt-2 text-lg font-bold">${lead.budget || 0}</div></div>))}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Widget Store Modal */}
      <AnimatePresence>
        {showWidgetStore && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">Widget Library</h3>
                <button onClick={() => setShowWidgetStore(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 transition-colors"><X className="h-4 w-4" /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">👑 Team Leaderboard</h4>
                    <p className="text-sm text-slate-500">Track sales performance across your team.</p>
                  </div>
                  <button 
                    disabled={widgetOrder.includes('leaderboard')}
                    onClick={() => { setWidgetOrder([...widgetOrder, 'leaderboard']); setShowWidgetStore(false); }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {widgetOrder.includes('leaderboard') ? 'Added' : 'Add to Dashboard'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">🚀 App Changelog</h4>
                    <p className="text-sm text-slate-500">View the history of updates made to the CRM.</p>
                  </div>
                  <button 
                    disabled={widgetOrder.includes('changelog')}
                    onClick={() => { setWidgetOrder([...widgetOrder, 'changelog']); setShowWidgetStore(false); }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {widgetOrder.includes('changelog') ? 'Added' : 'Add to Dashboard'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors">
                  <div>
                     <h4 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">Pie Chart Sources</h4>
                     <p className="text-sm text-slate-500">Breakdown of Lead Origin.</p>
                  </div>
                  <button 
                    disabled={widgetOrder.includes('sources')}
                    onClick={() => { setWidgetOrder([...widgetOrder, 'sources']); setShowWidgetStore(false); }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {widgetOrder.includes('sources') ? 'Added' : 'Add to Dashboard'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">Upcoming Meetings</h4>
                    <p className="text-sm text-slate-500">View timeline of scheduled calls.</p>
                  </div>
                  <button 
                    disabled={widgetOrder.includes('meetings')}
                    onClick={() => { setWidgetOrder([...widgetOrder, 'meetings']); setShowWidgetStore(false); }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {widgetOrder.includes('meetings') ? 'Added' : 'Add to Dashboard'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
