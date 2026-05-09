import React from 'react';
import { PawPrint, ShieldCheck, Truck, MessageSquare, Brain, ScanLine, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard({ setCurrentPage }: { setCurrentPage: (p: any) => void }) {
  const stats = [
    { label: 'My Pets', value: '2', change: '↑ Active', icon: PawPrint, color: 'text-sky-500', bg: 'bg-sky-50' },
    { label: 'Trust Score', value: '98.7', change: '↑ Excellent', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Shipments', value: '1', change: 'Track pets →', icon: Truck, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Behavior', value: 'AI', change: '● Active', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Vet Chat', value: 'Live', change: '● 50+ Langs', icon: MessageSquare, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">Good Morning, Ahmed 👋</h2>
        <p className="text-[#64748b] text-sm">AI systems active · Blockchain synced · 3 new alerts</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -4 }}
            className="bg-white p-4 rounded-2xl border border-[#e2e8f0] hover:shadow-lg hover:shadow-sky-50 transition-all cursor-pointer group"
          >
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <stat.icon size={20} />
            </div>
            <div className="text-2xl font-bold text-[#0ea5e9] tracking-tight">{stat.value}</div>
            <div className="text-xs font-semibold text-[#64748b]">{stat.label}</div>
            <div className="text-[10px] mt-1 text-green-500 font-bold">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] space-y-4">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider">⏱ Recent Activity</h3>
            <div className="space-y-6">
              <div className="flex gap-4 relative">
                <div className="w-0.5 bg-[#e2e8f0] absolute left-5 top-10 bottom-0"></div>
                <div className="w-10 h-10 rounded-full bg-sky-50 border-2 border-sky-500 flex items-center justify-center z-10 shrink-0">
                  <ScanLine size={16} className="text-sky-500" />
                </div>
                <div className="space-y-1 pt-1">
                  <div className="text-sm font-bold">AI Scan Completed - Max</div>
                  <div className="text-xs text-[#64748b]">Health Score: 94% · Healthy · Diet: High Protein</div>
                  <div className="inline-block mt-2 px-2 py-0.5 bg-gray-50 border border-gray-100 rounded text-[9px] font-mono text-gray-500">
                    Block #0xf2a19e3c · Confirmed
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 border-2 border-green-500 flex items-center justify-center z-10 shrink-0">
                  <PawPrint size={16} className="text-green-500" />
                </div>
                <div className="space-y-1 pt-1">
                  <div className="text-sm font-bold">Vaccine Record Logged</div>
                  <div className="text-xs text-[#64748b]">Due date met · Next: 12 months</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] space-y-4">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider">🚀 New Features</h3>
            <div className="grid sm:grid-cols-2 gap-4">
               {[
                 { title: 'Logistics', desc: 'Track pet shipments', icon: Truck, bg: 'bg-blue-50', color: 'text-blue-500', page: 'logistics' },
                 { title: 'Behavior', desc: 'AI Insights & Mood', icon: Brain, bg: 'bg-purple-50', color: 'text-purple-500', page: 'behavior' }
               ].map((feat, i) => (
                 <button 
                   key={i}
                   onClick={() => setCurrentPage(feat.page)}
                   className="flex items-center gap-4 p-4 rounded-xl border border-gray-50 hover:border-sky-200 hover:bg-sky-50/50 transition-all text-left"
                 >
                    <div className={`w-10 h-10 ${feat.bg} ${feat.color} rounded-lg flex items-center justify-center shrink-0`}>
                      <feat.icon size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{feat.title}</div>
                      <div className="text-xs text-[#64748b]">{feat.desc}</div>
                    </div>
                 </button>
               ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] space-y-4">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider">⚡ Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setCurrentPage('scan')}
                className="w-full bg-[#0ea5e9] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#0284c7] transition-all"
              >
                🔬 Scan a Pet
              </button>
              <button 
                onClick={() => setCurrentPage('chatbot')}
                className="w-full border-2 border-[#0ea5e9] text-[#0ea5e9] py-3 rounded-xl font-bold text-sm hover:bg-sky-50 transition-all"
              >
                💬 Ask AI Vet
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] space-y-4">
            <h3 className="text-xs font-bold text-red-500 uppercase tracking-wider flex items-center gap-2">
               <Bell size={14} /> Active Alerts
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5 shrink-0"></div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold">Vaccine Reminder</div>
                  <div className="text-[10px] text-[#64748b]">Check Max's vaccine schedule</div>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0"></div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold">Blockchain Sync</div>
                  <div className="text-[10px] text-[#64748b]">248,930 blocks · All valid</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
