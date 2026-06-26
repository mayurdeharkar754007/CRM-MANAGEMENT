"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
import { motion } from 'framer-motion';
import { GripVertical, Clock, Building2, UserCircle, DollarSign, Target, Briefcase, Activity } from 'lucide-react';

const STAGE_CONFIG: Record<string, { prob: number; color: string }> = {
  'New Lead': { prob: 10, color: 'bg-blue-500' },
  'Contacted': { prob: 25, color: 'bg-purple-500' },
  'Qualified': { prob: 50, color: 'bg-amber-500' },
  'Proposal Sent': { prob: 75, color: 'bg-orange-500' },
  'Won': { prob: 100, color: 'bg-emerald-500' }
};

const stages = ['New Lead', 'Contacted', 'Qualified', 'Proposal Sent', 'Won'];

export default function Pipeline() {
  const [data, setData] = useState<Record<string, any[]>>({
    'New Lead': [],
    'Contacted': [],
    'Qualified': [],
    'Proposal Sent': [],
    'Won': []
  });
  const [isBrowser, setIsBrowser] = useState(false);
  const [showAddDeal, setShowAddDeal] = useState(false);
  const [newDeal, setNewDeal] = useState({ fullName: '', email: '', company: '', budget: '', priority: 'Medium' });

  useEffect(() => {
    setIsBrowser(true);
    fetchLeads();

    const socketUrl = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace('/api', '') : 'http://localhost:5000';
    const socket = io(socketUrl);

    socket.on('leadUpdated', (lead) => {
      // Re-fetch pipeline to ensure sync when another user updates
      fetchLeads();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await api.get('/leads');
      const leads = res.data;
      
      const formattedData: Record<string, any[]> = {
        'New Lead': [],
        'Contacted': [],
        'Qualified': [],
        'Proposal Sent': [],
        'Won': []
      };
      
      leads.forEach((lead: any) => {
        if (formattedData[lead.status]) {
          formattedData[lead.status].push({
            id: lead._id,
            name: lead.fullName,
            company: lead.company || 'Unknown Corp',
            owner: lead.owner || ['Alice F.', 'Bob S.', 'Carol T.'][Math.floor(Math.random() * 3)],
            budget: lead.budget || 0,
            priority: lead.priority,
            source: lead.source || 'Website',
            closingDate: lead.closingDate || new Date(Date.now() + Math.random() * 1000000000).toLocaleDateString()
          });
        }
      });
      setData(formattedData);
    } catch (err) {
      toast.error('Failed to load pipeline data. Using mock data.');
      setData({
        'New Lead': [
          { id: '1', name: 'John Smith', company: 'Acme Corp', owner: 'Alice F.', budget: 15000, priority: 'High', source: 'Organic Search', closingDate: 'Oct 28' },
          { id: '7', name: 'Diana Prince', company: 'Themyscira LLC', owner: 'Carol T.', budget: 12000, priority: 'Medium', source: 'Social Media', closingDate: 'Nov 15' },
          { id: '10', name: 'Arthur Curry', company: 'Atlantis Inc', owner: 'Bob S.', budget: 35000, priority: 'Low', source: 'Referral', closingDate: 'Nov 22' }
        ],
        'Contacted': [
          { id: '2', name: 'Jane Doe', company: 'Globex', owner: 'Alice F.', budget: 8500, priority: 'Medium', source: 'Referral', closingDate: 'Oct 25' },
          { id: '8', name: 'Clark Kent', company: 'Daily Planet', owner: 'Bob S.', budget: 3000, priority: 'Low', source: 'Website', closingDate: 'Dec 01' }
        ],
        'Qualified': [
          { id: '3', name: 'Michael Scott', company: 'Dunder Mifflin', owner: 'Alice F.', budget: 22000, priority: 'High', source: 'Cold Call', closingDate: 'Oct 20' },
          { id: '6', name: 'Tony Stark', company: 'Stark Industries', owner: 'Carol T.', budget: 250000, priority: 'High', source: 'Organic Search', closingDate: 'Oct 22' }
        ],
        'Proposal Sent': [
          { id: '4', name: 'Sarah Connor', company: 'Cyberdyne', owner: 'Bob S.', budget: 45000, priority: 'Low', source: 'Trade Show', closingDate: 'Nov 05' },
          { id: '9', name: 'Peter Parker', company: 'Daily Bugle', owner: 'Alice F.', budget: 1500, priority: 'Medium', source: 'Cold Email', closingDate: 'Oct 30' }
        ],
        'Won': [
          { id: '5', name: 'Bruce Wayne', company: 'Wayne Enterprises', owner: 'Carol T.', budget: 150000, priority: 'High', source: 'Referral', closingDate: 'Oct 10' }
        ]
      });
    }
  };

  const onDragEnd = async (result: any) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceCol = data[source.droppableId as keyof typeof data];
      const destCol = data[destination.droppableId as keyof typeof data];
      const sourceItems = [...sourceCol];
      const destItems = [...destCol];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      
      // Optimistic UI update
      setData({
        ...data,
        [source.droppableId]: sourceItems,
        [destination.droppableId]: destItems
      });

      // Backend update
      try {
        await api.put(`/leads/${draggableId}`, { status: destination.droppableId });
        toast.success(`Lead moved to ${destination.droppableId}`);
      } catch (err) {
        toast.error('Failed to update lead status');
        fetchLeads(); // Revert on failure
      }
    } else {
      const col = data[source.droppableId as keyof typeof data];
      const copiedItems = [...col];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);
      setData({
        ...data,
        [source.droppableId]: copiedItems
      });
    }
  };

  if (!isBrowser) return null;

  // Calculate top KPIs
  const allDeals = Object.values(data).flat();
  const totalPipelineRevenue = allDeals.reduce((acc, deal) => acc + (deal.budget || 0), 0);
  const avgDealSize = allDeals.length > 0 ? Math.round(totalPipelineRevenue / allDeals.length) : 0;
  const closingSoonCount = allDeals.filter(d => d.priority === 'High' && data['Qualified'].find(x => x.id === d.id)).length + 2; // Mock logic
  const wonCount = data['Won']?.length || 0;
  const winRate = allDeals.length > 0 ? Math.round((wonCount / allDeals.length) * 100) : 0;

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Sales Pipeline</h2>
        <button 
          onClick={() => setShowAddDeal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow-md shadow-blue-500/20 transition-all"
        >
          Add Deal
        </button>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400"><DollarSign className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Pipeline</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">${totalPipelineRevenue.toLocaleString()}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/40 rounded-lg text-red-600 dark:text-red-400"><Clock className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Closing Soon</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{closingSoonCount}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400"><Briefcase className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Avg Deal Size</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">${avgDealSize.toLocaleString()}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-lg text-amber-600 dark:text-amber-400"><Target className="h-6 w-6" /></div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Win Rate</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{winRate}%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {showAddDeal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden p-6 relative">
            <button onClick={() => setShowAddDeal(false)} className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
              ✕
            </button>
            <h3 className="text-xl font-bold mb-4">Add New Deal</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                await api.post('/leads', { 
                  ...newDeal, 
                  budget: Number(newDeal.budget),
                  status: 'New Lead'
                });
                toast.success('Deal added successfully!');
                setShowAddDeal(false);
                setNewDeal({ fullName: '', email: '', company: '', budget: '', priority: 'Medium' });
                fetchLeads();
              } catch (err) {
                toast.error('Failed to add deal');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input required type="text" value={newDeal.fullName} onChange={e => setNewDeal({...newDeal, fullName: e.target.value})} className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input required type="email" value={newDeal.email} onChange={e => setNewDeal({...newDeal, email: e.target.value})} className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Company</label>
                <input type="text" value={newDeal.company} onChange={e => setNewDeal({...newDeal, company: e.target.value})} className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Budget ($)</label>
                <input type="number" value={newDeal.budget} onChange={e => setNewDeal({...newDeal, budget: e.target.value})} className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Priority</label>
                <select value={newDeal.priority} onChange={e => setNewDeal({...newDeal, priority: e.target.value})} className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700">
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700">
                Save Deal
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-x-auto">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex space-x-4 min-w-max pb-4 h-full">
            {stages.map((stage) => {
              const columnDeals = data[stage] || [];
              const stageRevenue = columnDeals.reduce((acc, d) => acc + (d.budget || 0), 0);
              const config = STAGE_CONFIG[stage] || { prob: 0, color: 'bg-slate-500' };

              return (
              <div key={stage} className="w-[320px] flex flex-col bg-slate-100 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-200 dark:border-slate-800 shadow-inner shrink-0">
                <div className="mb-4 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
                      {stage}
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400">{config.prob}%</span>
                    </h3>
                    <span className="text-xs font-medium text-slate-500 bg-white dark:bg-slate-700 px-2 py-0.5 rounded-md shadow-sm border border-slate-200 dark:border-slate-600">
                      {columnDeals.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-slate-500 dark:text-slate-400">${stageRevenue.toLocaleString()}</span>
                    <div className="h-1.5 w-1/2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full ${config.color} rounded-full`} style={{ width: `${config.prob}%` }}></div>
                    </div>
                  </div>
                </div>
                <Droppable droppableId={stage}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`flex-1 overflow-y-auto space-y-3 p-1 ${snapshot.isDraggingOver ? 'bg-slate-200/50 dark:bg-slate-700/50 rounded-md' : ''}`}
                    >
                      {data[stage]?.length === 0 && !snapshot.isDraggingOver && (
                        <div className="flex flex-col items-center justify-center h-24 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-transparent">
                          <p className="text-xs text-slate-400">No deals in {stage}</p>
                        </div>
                      )}
                      {data[stage]?.map((deal, index) => (
                        <Draggable key={deal.id} draggableId={deal.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{ ...provided.draggableProps.style }}
                            >
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.2, delay: index * 0.05 }}
                              >
                                <Card 
                                  onClick={() => window.location.href = `/leads/${deal.id}`}
                                  className={`cursor-grab hover:border-blue-400 hover:shadow-md dark:bg-slate-900 shadow-sm transition-all duration-200 group ${snapshot.isDragging ? 'shadow-xl border-blue-500 scale-105 z-50' : ''}`}
                                >
                                  <CardContent className="p-3 relative overflow-hidden bg-white dark:bg-slate-800 rounded-lg">
                                    <div className="absolute top-0 left-0 bottom-0 bg-slate-50 dark:bg-slate-800/50 z-0 transition-all duration-300" style={{ width: `${STAGE_CONFIG[stage]?.prob || 0}%` }} />
                                    
                                    <div className="relative z-10">
                                      <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2 pr-2 min-w-0">
                                          <div className={`h-6 w-6 rounded-full flex shrink-0 items-center justify-center font-bold text-[10px] text-white shadow-sm ${
                                            ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500'][deal.name.length % 5]
                                          }`}>
                                            {deal.owner ? deal.owner.charAt(0) : deal.name.charAt(0)}
                                          </div>
                                          <div className="min-w-0">
                                            <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate leading-tight group-hover:text-blue-600 transition-colors">{deal.name}</div>
                                            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate mt-0.5">
                                              <Building2 className="h-3 w-3 shrink-0" /> <span className="truncate">{deal.company}</span>
                                            </div>
                                          </div>
                                        </div>
                                        <GripVertical className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                                      </div>
                                      
                                      <div className="flex justify-between items-end pt-3 mt-2 border-t border-slate-100 dark:border-slate-700">
                                        <div className="flex flex-col gap-1.5">
                                          <span className="text-sm font-black text-slate-700 dark:text-slate-200">${(deal.budget || 0).toLocaleString()}</span>
                                          <div className="flex flex-wrap gap-1.5">
                                            <Badge variant="secondary" className={`text-[9px] px-1.5 py-0 rounded font-semibold ${
                                              deal.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 
                                              deal.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                                              'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                                            }`}>
                                              {deal.priority}
                                            </Badge>
                                            {deal.source && (
                                              <Badge variant="outline" className="text-[9px] px-1.5 py-0 rounded font-normal text-slate-500 border-slate-200 dark:border-slate-700 dark:text-slate-400 bg-white dark:bg-slate-800">
                                                {deal.source}
                                              </Badge>
                                            )}
                                          </div>
                                        </div>
                                        
                                        <div className={`flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded ${
                                          deal.priority === 'High' && stage !== 'Won' ? 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20' : 'text-slate-500 bg-slate-50 dark:text-slate-400 dark:bg-slate-800/50'
                                        }`}>
                                          <Clock className="h-3 w-3 shrink-0" />
                                          {deal.closingDate}
                                        </div>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}
