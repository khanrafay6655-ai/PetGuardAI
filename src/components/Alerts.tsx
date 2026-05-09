import React from 'react';
import { Bell, AlertCircle, Info, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Alerts() {
  const alerts = [
    {
      id: 1,
      type: 'critical',
      pet: 'Charlie',
      title: 'Lethargy detected',
      desc: 'Check Due — Behavior patterns show significantly reduced activity for 2 days.',
      time: '2 hours ago',
      icon: AlertCircle,
      color: 'text-red-500',
      bg: 'bg-red-50',
      border: 'border-red-100'
    },
    {
      id: 2,
      type: 'warning',
      pet: 'Luna',
      title: 'FVRCP Vaccine Due',
      desc: 'Annual booster is required in 5 days. Schedule with your clinic.',
      time: '1 day ago',
      icon: Clock,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
      border: 'border-amber-100'
    },
    {
      id: 3,
      type: 'info',
      pet: 'System',
      title: 'Blockchain Sync Success',
      desc: 'Daily integrity check passed — 248,930 blocks verified without errors.',
      time: 'Today, 06:00 AM',
      icon: CheckCircle2,
      color: 'text-sky-500',
      bg: 'bg-sky-50',
      border: 'border-sky-100'
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">🔔 Alerts</h2>
        <p className="text-[#64748b] text-sm">Health and systems notifications for your PetChain account</p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert, i) => (
          <motion.div 
            key={alert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-6 bg-white rounded-3xl border ${alert.border} shadow-sm flex items-start gap-5 hover:shadow-md transition-all`}
          >
             <div className={`w-12 h-12 ${alert.bg} ${alert.color} rounded-2xl flex items-center justify-center shrink-0`}>
                <alert.icon size={24} />
             </div>
             <div className="flex-1 space-y-1">
                <div className="flex justify-between items-start">
                   <div className="text-xs font-bold uppercase tracking-widest text-gray-400">
                      {alert.pet} · {alert.type}
                   </div>
                   <span className="text-[10px] font-medium text-gray-400">{alert.time}</span>
                </div>
                <h3 className={`text-lg font-bold tracking-tight ${alert.type === 'critical' ? 'text-red-900' : 'text-gray-900'}`}>
                   {alert.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{alert.desc}</p>
                <div className="pt-4 flex gap-3">
                   <button className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${alert.type === 'critical' ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-900 text-white hover:bg-black'}`}>
                      View Details
                   </button>
                   <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-gray-400 hover:bg-gray-50 transition-all">
                      Dismiss
                   </button>
                </div>
             </div>
          </motion.div>
        ))}
      </div>

      {alerts.length > 0 && (
        <button className="w-full py-4 text-sm font-bold text-gray-400 hover:text-sky-500 transition-colors uppercase tracking-widest">
           View Past Notifications
        </button>
      )}
    </div>
  );
}

