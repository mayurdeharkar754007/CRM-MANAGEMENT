"use client";

import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GripVertical } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

const COLUMNS = [
  { id: 'New Lead', probability: 10 }, 
  { id: 'Contacted', probability: 25 }, 
  { id: 'Qualified', probability: 50 }, 
  { id: 'Proposal Sent', probability: 75 }, 
  { id: 'Won', probability: 100 }, 
  { id: 'Lost', probability: 0 }
];

export default function KanbanBoard({ leads, setLeads }: { leads: any[], setLeads: any }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      // Moving between columns
      const updatedLeads = [...leads];
      const leadToMoveIndex = updatedLeads.findIndex(l => l._id === result.draggableId);
      
      if (leadToMoveIndex > -1) {
        const oldStatus = updatedLeads[leadToMoveIndex].status;
        const newStatus = destination.droppableId;
        
        // Optimistic UI update
        updatedLeads[leadToMoveIndex] = {
          ...updatedLeads[leadToMoveIndex],
          status: newStatus
        };
        setLeads(updatedLeads);
        
        try {
          await api.put(`/leads/${result.draggableId}`, { status: newStatus });
          toast.success(`Lead moved to ${newStatus}`);
        } catch (error) {
          // Revert on failure
          const revertedLeads = [...updatedLeads];
          revertedLeads[leadToMoveIndex].status = oldStatus;
          setLeads(revertedLeads);
          toast.error('Failed to move lead. Reverted.');
        }
      }
    }
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-6 pt-2 snap-x">
        {COLUMNS.map(column => {
          const columnLeads = leads.filter(lead => lead.status === column.id);
          const stageRevenue = columnLeads.reduce((acc, lead) => acc + (Number(lead.budget) || 0), 0);
          
          return (
            <div key={column.id} className="flex-col flex shrink-0 w-[320px] bg-slate-100/50 dark:bg-slate-900/50 rounded-xl p-3 border border-slate-200 dark:border-slate-800 snap-center shadow-inner">
              <div className="mb-4 px-1">
                <h3 className="font-semibold text-slate-700 dark:text-slate-200 flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    {column.id} 
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {column.probability}%
                    </span>
                  </span>
                  <span className="bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs py-1 px-2 rounded-md shadow-sm border border-slate-200 dark:border-slate-700">
                    {columnLeads.length}
                  </span>
                </h3>
                <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
                  <span>${stageRevenue.toLocaleString()}</span>
                  <div className="h-1 w-1/2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${column.probability}%` }}></div>
                  </div>
                </div>
              </div>
              
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`flex-1 min-h-[200px] transition-colors rounded-lg p-1 ${snapshot.isDraggingOver ? 'bg-blue-50/50 dark:bg-blue-900/20 ring-1 ring-blue-500/50' : ''}`}
                  >
                    {columnLeads.map((lead, index) => (
                      <Draggable key={lead._id} draggableId={lead._id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="mb-3 last:mb-0 group cursor-grab active:cursor-grabbing"
                            style={{ ...provided.draggableProps.style }}
                          >
                            <Card className={`border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-300 ${snapshot.isDragging ? 'shadow-2xl ring-2 ring-blue-500/50 scale-[1.03] rotate-2 z-50' : 'hover:shadow-md hover:border-blue-400/50 dark:hover:border-blue-500/50'}`}>
                              <CardContent className="p-3 relative bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
                                {/* Probability Background fill */}
                                <div className="absolute top-0 left-0 bottom-0 bg-blue-50 dark:bg-blue-900/10 transition-all duration-300 z-0" style={{ width: `${column.probability}%` }} />
                                                                <div className="relative z-10">
                                    <GripVertical className="absolute top-1 right-0 h-4 w-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="flex items-start gap-2.5 mb-2 pr-6">
                                      <div className={`h-7 w-7 rounded-full flex shrink-0 items-center justify-center font-bold text-[10px] text-white shadow-sm ${
                                        ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500'][lead.fullName.length % 5]
                                      }`}>
                                        {lead.fullName.charAt(0)}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="font-semibold text-slate-800 dark:text-slate-100 truncate text-sm leading-tight">{lead.fullName}</div>
                                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{lead.company}</div>
                                      </div>
                                    </div>
                                    {lead.source && (
                                      <div className="mb-3">
                                        <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700 font-normal text-[9px] px-1.5 py-0">
                                          {lead.source}
                                        </Badge>
                                      </div>
                                    )}
                                  
                                  <div className="flex justify-between items-end pt-3 border-t border-slate-100 dark:border-slate-700">
                                    <div className="flex flex-col gap-1">
                                      <span className="text-xs font-black text-slate-700 dark:text-slate-300">${(lead.budget || 0).toLocaleString()}</span>
                                      <Badge variant="secondary" className={`text-[9px] px-1.5 py-0 rounded ${
                                        lead.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 
                                        lead.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                                        'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                                      }`}>
                                        {lead.priority}
                                      </Badge>
                                    </div>
                                    <span className="text-[10px] font-medium text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-1.5 py-0.5 rounded">
                                      {new Date(lead.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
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
  );
}
