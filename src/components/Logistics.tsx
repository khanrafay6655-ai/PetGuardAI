import React, { useState } from 'react';
import { Truck, MapPin, CheckCircle2, AlertCircle, Clock, ShieldCheck, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function Logistics() {
  const nodes = [
    {
      id: 'n1',
      location: 'Green Farm, Lahore',
      time: 'Jan 5, 2025 · 08:00 AM',
      status: 'Departed',
      details: [
        { label: 'Condition', val: 'Excellent', color: 'text-emerald-500' },
        { label: 'Temp', val: '38.1°C' },
        { label: 'Water', val: 'Yes ✓', color: 'text-emerald-500' }
      ],
      hash: '0x4a2f3c8d1e9b',
      score: 95
    },
    {
      id: 'n2',
      location: 'Gujranwala Checkpoint',
      time: 'Jan 5, 2025 · 11:30 AM',
      status: 'Inspection Passed',
      details: [
        { label: 'Inspector', val: 'Dr. Khalid' },
        { label: 'Documents', val: 'All Clear ✓', color: 'text-emerald-500' }
      ],
      hash: '0x7b3e2a9f5c1d',
      score: 92
    },
    {
      id: 'n3',
      location: 'M2 Motorway',
      time: 'Jan 5, 2025 · 01:15 PM',
      status: 'Delay Detected (45m)',
      type: 'warning',
      details: [
        { label: 'Reason', val: 'Traffic Jam' },
        { label: 'Stress', val: 'Mild', color: 'text-yellow-500' }
      ],
      hash: '0x9c1d5e7b3f2a',
      score: 85
    },
    {
      id: 'n4',
      location: 'PetCare Clinic, Rawalpindi',
      time: 'Jan 6, 2025 · 10:00 AM',
      status: 'Final Health Check',
      details: [
        { label: 'Vet', val: 'Dr. Ahmed Ali' },
        { label: 'Vaccinated', val: 'Yes ✓', color: 'text-emerald-500' }
      ],
      hash: '0xd4f81c3a6b9e',
      score: 94
    },
    {
      id: 'n5',
      location: 'Home, Rawalpindi',
      time: 'Jan 6, 2025 · 03:45 PM',
      status: 'DELIVERED ✅',
      type: 'success',
      details: [
        { label: 'Final Score', val: '94%', color: 'text-emerald-500' },
        { label: 'Status', val: 'Settled' }
      ],
      hash: '0xf2a19e3c',
      score: 94
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#0f172a]">🚚 Logistics Timeline</h2>
          <p className="text-[#64748b] text-sm">Real-time blockchain-verified pet tracking</p>
        </div>
        <button className="bg-sky-500 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-sky-600 transition-all">
          <Plus size={18} /> New Shipment
        </button>
      </div>

      <div className="bg-white p-6 rounded-[2rem] border border-[#e2e8f0] shadow-sm">
         <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-500">
               <Truck size={24} />
            </div>
            <div>
               <div className="text-lg font-bold tracking-tight">Shipment #SHP-2025-001</div>
               <div className="text-xs text-gray-400">Max (Golden Retriever) · Lahore → Rawalpindi</div>
            </div>
            <div className="ml-auto px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-100">
               Status: Delivered
            </div>
         </div>

         <div className="space-y-8 relative">
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-100"></div>
            
            {nodes.map((node, i) => (
              <motion.div 
                key={node.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 group"
              >
                <div className={`
                   absolute left-[18px] top-1 w-3 h-3 rounded-full border-2 bg-white z-10 transition-transform group-hover:scale-150
                   ${node.type === 'warning' ? 'border-yellow-500' : node.type === 'success' ? 'border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'border-sky-500'}
                `}></div>

                <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4 hover:border-sky-200 transition-all shadow-sm hover:shadow-md">
                   <div className="flex justify-between items-start">
                      <div>
                         <div className="text-sm font-bold tracking-tight">{node.location}</div>
                         <div className="text-[10px] text-gray-400 flex items-center gap-1 mt-1">
                            <Clock size={10} /> {node.time}
                         </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold ${node.type === 'warning' ? 'bg-yellow-50 text-yellow-600' : 'bg-sky-50 text-sky-600'}`}>
                         {node.status}
                      </div>
                   </div>

                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {node.details.map((det, idx) => (
                        <div key={idx} className="bg-gray-50/50 rounded-xl p-2.5 border border-gray-50">
                           <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{det.label}</div>
                           <div className={`text-xs font-bold mt-0.5 ${det.color || 'text-gray-900'}`}>{det.val}</div>
                        </div>
                      ))}
                   </div>

                   <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-[10px]">
                         <CheckCircle2 size={12} />
                         Verified Node
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400 font-mono text-[9px]">
                         <ShieldCheck size={12} className="text-sky-400" />
                         {node.hash}
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}

