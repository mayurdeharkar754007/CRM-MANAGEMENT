"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download, Search } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, FileEdit, LayoutGrid, List, Phone, Mail, DollarSign, Users, Briefcase, Activity, Target } from 'lucide-react';
import dynamic from 'next/dynamic';
const KanbanBoard = dynamic(() => import('@/components/KanbanBoard'), { 
  ssr: false, 
  loading: () => <div className="p-8 text-center text-slate-500">Loading Kanban Board...</div> 
});

function EditableCell({ 
  value, 
  onSave, 
  type = "text" 
}: { 
  value: string; 
  onSave: (val: string) => void;
  type?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  const handleSave = async () => {
    if (tempValue !== value) {
      setIsSaving(true);
      await onSave(tempValue);
      setIsSaving(false);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="relative flex items-center" onClick={e => e.stopPropagation()}>
        <Input 
          autoFocus
          className="h-8 text-sm px-2 pr-8 border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-500"
          value={tempValue}
          onChange={e => setTempValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={e => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') {
              setTempValue(value);
              setIsEditing(false);
            }
          }}
        />
        <AnimatePresence>
          {isSaving && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute right-2 text-blue-500">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-3 w-3 border-2 border-blue-500 border-t-transparent rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div 
      className="px-2 py-1 -mx-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-text group relative"
      onDoubleClick={(e) => {
        e.stopPropagation();
        setIsEditing(true);
      }}
    >
      {value}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0 }} // Hidden normally, managed by group-hover in CSS, wait, better to just use tailwind group-hover
        className="absolute right-2 top-1.5 opacity-0 group-hover:opacity-100 text-slate-400"
      >
        <FileEdit className="h-3 w-3" />
      </motion.div>
    </div>
  );
}

export default function Leads() {
  const [leads, setLeads] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState<'list' | 'board'>('list');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sortConfig, setSortConfig] = useState<{key: string, direction: 'asc'|'desc'} | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const router = useRouter();

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await api.get('/leads');
        setLeads(res.data);
      } catch (err) {
        setLeads([
          { _id: '1', fullName: 'John Smith', company: 'Acme Corp', email: 'john@acme.com', phone: '+1 555-0101', source: 'Organic Search', budget: 15000, status: 'New Lead', priority: 'High', createdAt: '2023-10-01' },
          { _id: '2', fullName: 'Jane Doe', company: 'Globex', email: 'jane@globex.com', phone: '+1 555-0102', source: 'Referral', budget: 8500, status: 'Contacted', priority: 'Medium', createdAt: '2023-10-02' },
          { _id: '3', fullName: 'Michael Scott', company: 'Dunder Mifflin', email: 'mscott@dundermifflin.com', phone: '+1 555-0103', source: 'Cold Call', budget: 22000, status: 'Qualified', priority: 'High', createdAt: '2023-10-05' },
          { _id: '4', fullName: 'Sarah Connor', company: 'Cyberdyne', email: 'sconnor@skynet.com', phone: '+1 555-0104', source: 'Trade Show', budget: 45000, status: 'Proposal Sent', priority: 'Low', createdAt: '2023-10-08' },
          { _id: '5', fullName: 'Bruce Wayne', company: 'Wayne Enterprises', email: 'bwayne@wayne.com', phone: '+1 555-0105', source: 'Referral', budget: 150000, status: 'Won', priority: 'High', createdAt: '2023-10-10' },
          { _id: '6', fullName: 'Tony Stark', company: 'Stark Industries', email: 'stark@stark.com', phone: '+1 555-0106', source: 'Organic Search', budget: 250000, status: 'Qualified', priority: 'High', createdAt: '2023-10-12' },
          { _id: '7', fullName: 'Diana Prince', company: 'Themyscira LLC', email: 'diana@amazon.com', phone: '+1 555-0107', source: 'Social Media', budget: 12000, status: 'New Lead', priority: 'Medium', createdAt: '2023-10-15' },
          { _id: '8', fullName: 'Clark Kent', company: 'Daily Planet', email: 'ckent@dailyplanet.com', phone: '+1 555-0108', source: 'Website', budget: 3000, status: 'Contacted', priority: 'Low', createdAt: '2023-10-18' },
          { _id: '9', fullName: 'Peter Parker', company: 'Daily Bugle', email: 'pparker@bugle.com', phone: '+1 555-0109', source: 'Cold Email', budget: 1500, status: 'Proposal Sent', priority: 'Medium', createdAt: '2023-10-20' },
          { _id: '10', fullName: 'Arthur Curry', company: 'Atlantis Inc', email: 'arthur@atlantis.com', phone: '+1 555-0110', source: 'Referral', budget: 35000, status: 'New Lead', priority: 'Low', createdAt: '2023-10-22' }
        ]);
        toast.error('Could not connect to backend. Using mock data.');
      }
    };
    fetchLeads();
  }, []);

  const exportCSV = () => {
    const headers = ['Name', 'Company', 'Email', 'Phone', 'Source', 'Budget', 'Status', 'Priority', 'Date'];
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(',') + '\n' 
      + filteredLeads.map(l => `${l.fullName},${l.company},${l.email},${l.phone || ''},${l.source || ''},${l.budget || 0},${l.status},${l.priority},${new Date(l.createdAt).toLocaleDateString()}`).join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "smart_crm_leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Leads exported to CSV.');
  };

  let filteredLeads = leads.filter(lead => 
    lead.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lead.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortConfig) {
    filteredLeads.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = filteredLeads.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === paginatedLeads.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedLeads.map(l => l._id));
    }
  };

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const totalPipelineValue = leads.reduce((acc, lead) => acc + (lead.budget || 0), 0);
  const activeProposals = leads.filter(l => l.status === 'Proposal Sent').length;
  const wonLeads = leads.filter(l => l.status === 'Won').length;
  const winRate = leads.length > 0 ? Math.round((wonLeads / leads.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Leads Management</h2>
        <div className="space-x-3">
          <Button onClick={exportCSV} variant="outline" className="text-slate-600 dark:text-slate-300">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all">Add New Lead</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Leads</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{leads.length}</h3>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pipeline Value</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">${totalPipelineValue.toLocaleString()}</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-lg text-amber-600 dark:text-amber-400">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Win Rate</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{winRate}%</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-lg text-purple-600 dark:text-purple-400">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Proposals</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{activeProposals}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 gap-4">
          <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-lg">
            <Button 
              variant={view === 'list' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setView('list')}
              className={view === 'list' ? 'bg-white text-slate-800 shadow-sm hover:bg-white dark:bg-slate-700 dark:text-white' : 'text-slate-500'}
            >
              <List className="w-4 h-4 mr-2" /> List
            </Button>
            <Button 
              variant={view === 'board' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setView('board')}
              className={view === 'board' ? 'bg-white text-slate-800 shadow-sm hover:bg-white dark:bg-slate-700 dark:text-white' : 'text-slate-500'}
            >
              <LayoutGrid className="w-4 h-4 mr-2" /> Board
            </Button>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              type="text"
              placeholder="Search leads..."
              className="pl-9 bg-slate-50/50 dark:bg-slate-900/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className={view === 'board' ? 'p-0 pb-4' : ''}>
          {view === 'list' ? (
          <>
          <Table className="w-full relative">
            <TableHeader className="sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm z-10 shadow-sm border-b border-slate-200 dark:border-slate-800">
              <TableRow>
                <TableHead className="w-[50px] text-center">
                  <input type="checkbox" className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer" onChange={toggleSelectAll} checked={selectedIds.length === paginatedLeads.length && paginatedLeads.length > 0} />
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('fullName')}>Lead {sortConfig?.key === 'fullName' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('company')}>Company {sortConfig?.key === 'company' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('source')}>Source {sortConfig?.key === 'source' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('budget')}>Budget {sortConfig?.key === 'budget' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('status')}>Status {sortConfig?.key === 'status' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('priority')}>Priority {sortConfig?.key === 'priority' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors select-none" onClick={() => handleSort('createdAt')}>Created {sortConfig?.key === 'createdAt' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLeads.map((lead, index) => (
                <motion.tr 
                  key={lead._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer border-b relative ${selectedIds.includes(lead._id) ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                  onClick={() => router.push(`/leads/${lead._id}`)}
                >
                  <TableCell className="text-center" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer" checked={selectedIds.includes(lead._id)} onChange={(e) => toggleSelect(lead._id, e as any)} />
                  </TableCell>
                  <TableCell className="font-medium text-slate-800 dark:text-slate-200">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full flex shrink-0 items-center justify-center font-bold text-xs text-white shadow-sm ${
                        ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500'][lead.fullName.length % 5]
                      }`}>
                        {lead.fullName.charAt(0)}
                      </div>
                      <EditableCell 
                        value={lead.fullName} 
                        onSave={async (val) => {
                          try {
                            await api.put(`/leads/${lead._id}`, { fullName: val });
                            setLeads(prev => prev.map(l => l._id === lead._id ? { ...l, fullName: val } : l));
                            toast.success('Name updated');
                          } catch (e) { toast.error('Failed to update'); }
                        }}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">
                    <EditableCell 
                      value={lead.company} 
                      onSave={async (val) => {
                        try {
                          await api.put(`/leads/${lead._id}`, { company: val });
                          setLeads(prev => prev.map(l => l._id === lead._id ? { ...l, company: val } : l));
                          toast.success('Company updated');
                        } catch (e) { toast.error('Failed to update'); }
                      }}
                    />
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                        <Mail className="h-3 w-3 text-slate-400" /> {lead.email}
                      </div>
                      {lead.phone && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Phone className="h-3 w-3 text-slate-400" /> {lead.phone}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700 font-normal">
                      {lead.source || 'Unknown'}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-slate-700 dark:text-slate-300">
                    ${(lead.budget || 0).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800">
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      lead.priority === 'High' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800' : 
                      lead.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800' : 
                      'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400'
                    }>
                      {lead.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-500 dark:text-slate-400 text-sm">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20" title="Call">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20" title="Email">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 text-blue-600 dark:text-blue-400">View</Button>
                    </div>
                  </TableCell>
                </motion.tr>
              ))}
              {filteredLeads.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12 text-slate-500 bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex flex-col items-center">
                      <Search className="h-10 w-10 text-slate-300 mb-3" />
                      <p className="text-base font-medium">No leads found</p>
                      <p className="text-sm">We couldn't find any leads matching "{searchTerm}"</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm text-slate-500">
                Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredLeads.length)}</span> of <span className="font-medium">{filteredLeads.length}</span> results
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>Previous</Button>
                <Button variant="outline" size="sm" onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>Next</Button>
              </div>
            </div>
          )}
          
          {/* Bulk Actions Floating Bar */}
          <AnimatePresence>
            {selectedIds.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 50 }} 
                className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-50 border border-slate-700"
              >
                <span className="text-sm font-medium">{selectedIds.length} leads selected</span>
                <div className="h-4 w-px bg-slate-600" />
                <Button size="sm" variant="ghost" className="hover:bg-slate-800 text-slate-300 hover:text-white h-8">Delete</Button>
                <Button size="sm" variant="ghost" className="hover:bg-slate-800 text-slate-300 hover:text-white h-8">Export</Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white h-8 rounded-full px-4">Edit Status</Button>
              </motion.div>
            )}
          </AnimatePresence>
          </>
          ) : (
            <div className="px-4">
              <KanbanBoard leads={filteredLeads} setLeads={setLeads} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
