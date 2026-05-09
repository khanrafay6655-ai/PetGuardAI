import React from 'react';
import { Database, Search, Map, ShieldCheck, Globe, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function PetDatabase() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#0f172a]">🌐 Global Pet Database</h2>
          <p className="text-[#64748b] text-sm">Decentralized ledger of breeds, health trends, and lost pets</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold border border-emerald-100 flex items-center gap-2">
              <ShieldCheck size={14} /> 2.4M Records
           </div>
        </div>
      </div>

      <div className="relative group">
         <div className="absolute inset-y-0 left-4 flex items-center text-gray-400 group-focus-within:text-sky-500 transition-colors">
            <Search size={20} />
         </div>
         <input 
            type="text" 
            placeholder="Search by breed, microchip ID, or blockchain hash..."
            className="w-full bg-white border border-[#e2e8f0] rounded-[2rem] pl-12 pr-6 py-4 shadow-sm focus:outline-none focus:border-sky-500 focus:shadow-xl focus:shadow-sky-50 transition-all text-sm"
         />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#0f172a] rounded-[2.5rem] p-8 text-white relative overflow-hidden h-[400px]">
               <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
               <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                     <div>
                        <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                           <Map size={20} className="text-sky-400" />
                           DeFi Pet Density Map
                        </h3>
                        <p className="text-xs text-sky-400 font-medium">Real-time global activity</p>
                     </div>
                     <div className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold border border-white/10">
                        Live Sync
                     </div>
                  </div>
                  
                  <div className="flex items-center justify-center">
                     <Globe size={180} className="text-sky-500/20 animate-pulse" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                     <div className="space-y-1">
                        <div className="text-[10px] text-sky-400 font-bold uppercase tracking-widest">Active Nodes</div>
                        <div className="text-lg font-bold">1,204</div>
                     </div>
                     <div className="space-y-1">
                        <div className="text-[10px] text-sky-400 font-bold uppercase tracking-widest">Scans/hr</div>
                        <div className="text-lg font-bold">45.8k</div>
                     </div>
                     <div className="space-y-1">
                        <div className="text-[10px] text-sky-400 font-bold uppercase tracking-widest">Verified</div>
                        <div className="text-lg font-bold">99.9%</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
               <h3 className="font-bold text-gray-900 px-2">Trending Breeds (Weekly)</h3>
               <div className="grid sm:grid-cols-2 gap-3">
                  {['Golden Retriever', 'Persian Cat', 'German Shepherd', 'Beagle'].map((breed, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-50 hover:border-sky-100 hover:bg-sky-50 transition-all group">
                       <span className="text-sm font-bold text-gray-700 group-hover:text-sky-600">{breed}</span>
                       <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500">
                          <Activity size={12} /> +{12 - i}%
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-6 text-center lg:text-left">
            <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-[2.5rem] p-8 text-white space-y-6 shadow-xl shadow-sky-100">
               <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Star size={32} />
               </div>
               <div className="space-y-2">
                  <h3 className="text-xl font-bold leading-tight">Join the Network</h3>
                  <p className="text-xs opacity-80 leading-relaxed font-medium">
                     Become a community node and earn tokens for verifying pet health records.
                  </p>
               </div>
               <button className="w-full bg-white text-sky-600 py-3 rounded-xl font-bold shadow-lg shadow-sky-700/20 hover:scale-[1.02] transition-all">
                  Apply as Validator
               </button>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4 shadow-sm">
               <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last 5 Block Entries</h4>
               <div className="space-y-3">
                  {[1,2,3,4,5].map(j => (
                    <div key={j} className="flex items-start gap-3">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 animate-pulse"></div>
                       <div className="space-y-0.5">
                          <div className="text-[11px] font-bold font-mono text-gray-800">0x4a2f...2e{j}b</div>
                          <div className="text-[9px] text-gray-400">Vaccine Recorded · 2m ago</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

