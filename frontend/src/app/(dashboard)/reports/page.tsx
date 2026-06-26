"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart as BarIcon, LineChart as LineIcon, PieChart as PieIcon } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, AreaChart, Area, Legend, PieChart, Pie, Cell, ComposedChart } from 'recharts';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Calendar as CalendarIcon, Sparkles, Filter, ChevronDown, FileText, TrendingUp, TrendingDown, Users, DollarSign, Activity, Target } from 'lucide-react';
import { useState } from 'react';

const data = [
  { name: 'Jan', revenue: 4000, leads: 240, rate: 20 },
  { name: 'Feb', revenue: 3000, leads: 139, rate: 22 },
  { name: 'Mar', revenue: 5000, leads: 480, rate: 25 },
  { name: 'Apr', revenue: 2780, leads: 390, rate: 21 },
  { name: 'May', revenue: 1890, leads: 480, rate: 18 },
  { name: 'Jun', revenue: 2390, leads: 800, rate: 27 },
  { name: 'Jul', revenue: 3490, leads: 920, rate: 29 },
  { name: 'Aug', revenue: 4200, leads: 1050, rate: 32 },
  { name: 'Sep', revenue: 5800, leads: 1250, rate: 36 },
  { name: 'Oct', revenue: 4900, leads: 1100, rate: 34 },
  { name: 'Nov', revenue: 6100, leads: 1500, rate: 41 },
  { name: 'Dec', revenue: 7500, leads: 1800, rate: 45 },
];

const forecastData = [
  { name: 'Jan', actual: 4000, predicted: 4000 },
  { name: 'Feb', actual: 3000, predicted: 3100 },
  { name: 'Mar', actual: 5000, predicted: 4900 },
  { name: 'Apr', actual: 2780, predicted: 2900 },
  { name: 'May', actual: 1890, predicted: 2100 },
  { name: 'Jun', actual: 2390, predicted: 2500 },
  { name: 'Jul', actual: 3490, predicted: 3600 },
  { name: 'Aug', actual: null, predicted: 4300 },
  { name: 'Sep', actual: null, predicted: 5100 },
  { name: 'Oct', actual: null, predicted: 6200 },
];

const sourceData = [
  { name: 'Organic Search', value: 45 },
  { name: 'Referral', value: 25 },
  { name: 'Cold Call', value: 15 },
  { name: 'Social Media', value: 10 },
  { name: 'Other', value: 5 },
];
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#64748b'];

const repPerformanceData = [
  { name: 'Alice F.', closed: 420, target: 400 },
  { name: 'Carol T.', closed: 380, target: 350 },
  { name: 'Bob S.', closed: 210, target: 300 },
  { name: 'Dave W.', closed: 180, target: 200 },
];

const topDealsData = [
  { id: 1, company: 'Wayne Enterprises', rep: 'Carol T.', value: 500000, date: 'Oct 10, 2026', status: 'Won' },
  { id: 2, company: 'Stark Industries', rep: 'Carol T.', value: 250000, date: 'Oct 22, 2026', status: 'In Progress' },
  { id: 3, company: 'Dunder Mifflin', rep: 'Alice F.', value: 22000, date: 'Oct 20, 2026', status: 'In Progress' },
  { id: 4, company: 'Cyberdyne', rep: 'Bob S.', value: 45000, date: 'Nov 05, 2026', status: 'In Progress' },
  { id: 5, company: 'Acme Corp', rep: 'Alice F.', value: 15000, date: 'Oct 28, 2026', status: 'Won' },
];

export default function Reports() {
  const [dateRange, setDateRange] = useState('This Year');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Reports & Analytics</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">AI-powered insights and business forecasting</p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Global Date Filter */}
          <div className="relative group">
            <Button variant="outline" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
              <CalendarIcon className="mr-2 h-4 w-4 text-blue-500" />
              {dateRange}
              <ChevronDown className="ml-2 h-4 w-4 text-slate-400" />
            </Button>
            <div className="absolute top-full right-0 mt-1 w-48 bg-white dark:bg-slate-800 rounded-md shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-1">
              {['Today', 'This Week', 'This Month', 'This Quarter', 'This Year', 'Custom Range...'].map(range => (
                <button key={range} onClick={() => setDateRange(range)} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Export Options */}
          <div className="relative group">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
            <div className="absolute top-full right-0 mt-1 w-40 bg-white dark:bg-slate-800 rounded-md shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-1">
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 flex items-center">
                <FileText className="mr-2 h-4 w-4 text-red-500" /> Export PDF
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 flex items-center">
                <FileText className="mr-2 h-4 w-4 text-green-500" /> Export CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Total MRR",
            icon: <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
            value: "$142,500",
            subtext: "+12.5% vs last month",
            subIcon: <TrendingUp className="h-3 w-3 mr-1" />,
            subColor: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-blue-100 dark:bg-blue-900/30"
          },
          {
            title: "Customer Acquisition Cost",
            icon: <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
            value: "$245.50",
            subtext: "-4.2% vs last month",
            subIcon: <TrendingDown className="h-3 w-3 mr-1" />,
            subColor: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-purple-100 dark:bg-purple-900/30"
          },
          {
            title: "Net Churn Rate",
            icon: <Activity className="h-5 w-5 text-rose-600 dark:text-rose-400" />,
            value: "1.2%",
            subtext: "+0.3% vs last month",
            subIcon: <TrendingUp className="h-3 w-3 mr-1" />,
            subColor: "text-rose-600 dark:text-rose-400",
            bg: "bg-rose-100 dark:bg-rose-900/30"
          },
          {
            title: "Overall Win Rate",
            icon: <Target className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
            value: "28.4%",
            subtext: "+2.1% vs last month",
            subIcon: <TrendingUp className="h-3 w-3 mr-1" />,
            subColor: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-amber-100 dark:bg-amber-900/30"
          }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow duration-300 border-slate-200 dark:border-slate-800">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{stat.title}</h3>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</div>
                  <div className={`flex items-center text-xs mt-2 font-semibold ${stat.subColor}`}>
                    {stat.subIcon}
                    {stat.subtext}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="min-h-[400px] hover:shadow-lg transition-shadow duration-300 border-indigo-100 dark:border-indigo-900/30 bg-gradient-to-br from-white to-indigo-50/30 dark:from-slate-900 dark:to-indigo-950/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Sparkles className="w-64 h-64 text-indigo-500" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between z-10 relative">
              <div>
                <CardTitle className="text-lg text-slate-800 dark:text-slate-100 flex items-center">
                  <Sparkles className="mr-2 h-5 w-5 text-indigo-500" />
                  AI Revenue Forecast
                </CardTitle>
                <p className="text-sm text-slate-500 mt-1">Predictive model based on historical pipeline velocity</p>
              </div>
              <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 font-semibold border border-indigo-200 dark:border-indigo-800">
                High Confidence
              </Badge>
            </CardHeader>
            <CardContent className="h-[350px] z-10 relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} tick={{fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: any) => [`$${value.toLocaleString()}`, undefined]}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" name="Actual Revenue" dataKey="actual" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                  <Area type="monotone" name="AI Prediction" dataKey="predicted" stroke="#8b5cf6" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="min-h-[350px] hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Revenue by Month</CardTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600"><Filter className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.slice(0, 7)}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} tick={{fontSize: 12, fill: '#64748b'}} />
                  <Tooltip cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} className="hover:opacity-80 transition-opacity" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card className="min-h-[350px] hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Revenue by Source</CardTitle>
            </CardHeader>
            <CardContent className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="lg:col-span-2"
        >
          <Card className="min-h-[350px] hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Sales Team Performance vs Target (in $k)</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={repPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Legend iconType="circle" />
                  <Bar dataKey="closed" name="Closed Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                  <Line type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={3} dot={{r: 5}} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="lg:col-span-2"
        >
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-lg text-slate-800 dark:text-slate-100">Top Deals of the Quarter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900 dark:text-slate-400">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg">Company</th>
                      <th className="px-4 py-3">Assigned Rep</th>
                      <th className="px-4 py-3">Value</th>
                      <th className="px-4 py-3">Closing Date</th>
                      <th className="px-4 py-3 rounded-r-lg">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topDealsData.map((deal) => (
                      <tr key={deal.id} className="border-b dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-4 py-4 font-semibold text-slate-800 dark:text-slate-200">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 font-bold">
                              {deal.company.charAt(0)}
                            </div>
                            {deal.company}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className={`h-6 w-6 rounded-full flex shrink-0 items-center justify-center font-bold text-[10px] text-white shadow-sm ${
                              ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500'][deal.rep.length % 5]
                            }`}>
                              {deal.rep.charAt(0)}
                            </div>
                            {deal.rep}
                          </div>
                        </td>
                        <td className="px-4 py-4 font-bold text-slate-700 dark:text-slate-300">
                          ${deal.value.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-slate-500 dark:text-slate-400">
                          {deal.date}
                        </td>
                        <td className="px-4 py-4">
                          <Badge variant="outline" className={deal.status === 'Won' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20' : 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20'}>
                            {deal.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
