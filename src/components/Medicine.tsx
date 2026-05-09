import React, { useState } from 'react';
import { Pill, Activity, FlaskConical, Syringe, Heart, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Medicine() {
  const [selected, setSelected] = useState<string | null>('Infection');

  const data = {
    'Infection': {
      icon: FlaskConical,
      color: 'text-sky-500',
      bg: 'bg-sky-50',
      rows: [
        { label: 'Amoxicillin 10–20mg/kg', val: '2x daily · 7d · Bacterial' },
        { label: 'Doxycycline 5–10mg/kg', val: '1x daily · 10d · Respiratory' },
        { label: 'Metronidazole 10–15mg/kg', val: '2x daily · 5d · Intestinal' }
      ],
      warn: 'Always consult a vet before administering antibiotics.'
    },
    'Wound & Injury': {
      icon: Activity,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
      rows: [
        { label: 'Chlorhexidine 2%', val: 'Clean twice daily' },
        { label: 'Meloxicam 0.1mg/kg', val: 'Once daily · Pain & inflammation' }
      ]
    },
    'Vaccines': {
      icon: Syringe,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
      rows: [
        { label: 'Rabies', val: 'Annual booster required' },
        { label: 'DHPP (Dog)', val: '6, 8, 12, 16 weeks → annual' }
      ]
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">💊 Medicine Advisor</h2>
        <p className="text-[#64748b] text-sm">AI-indexed guidance for common pet medical conditions</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
         {Object.entries(data).map(([key, item]) => (
           <button
             key={key}
             onClick={() => setSelected(key)}
             className={`
               p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center
               ${selected === key ? 'bg-sky-500 text-white border-sky-500 shadow-lg shadow-sky-100' : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'}
             `}
           >
             <item.icon size={20} />
             <span className="text-[10px] font-bold uppercase tracking-wider">{key}</span>
           </button>
         ))}
      </div>

      {selected && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6"
        >
           <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${data[selected as keyof typeof data].bg} ${data[selected as keyof typeof data].color} rounded-2xl flex items-center justify-center`}>
                 {React.createElement(data[selected as keyof typeof data].icon, { size: 24 })}
              </div>
              <h3 className="text-xl font-bold tracking-tight">{selected}</h3>
           </div>

           <div className="divide-y divide-gray-50 border-y border-gray-50">
              {data[selected as keyof typeof data].rows.map((row, i) => (
                <div key={i} className="py-4 flex justify-between items-center text-sm">
                   <span className="font-bold text-gray-700">{row.label}</span>
                   <span className="text-gray-400 font-medium">{row.val}</span>
                </div>
              ))}
           </div>

           {data[selected as keyof typeof data].warn && (
             <div className="flex gap-3 p-4 bg-yellow-50 border border-yellow-100 rounded-2xl text-yellow-700 text-xs">
                <AlertTriangle className="shrink-0" size={16} />
                <p className="font-medium">{data[selected as keyof typeof data].warn}</p>
             </div>
           )}
        </motion.div>
      )}

      <div className="p-6 bg-red-50 border border-red-100 rounded-[2rem] flex flex-col md:flex-row items-center gap-6">
         <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-red-500 shadow-sm shrink-0">
            <AlertTriangle size={28} />
         </div>
         <div className="space-y-1 text-center md:text-left">
            <h4 className="font-bold text-red-900">Safety Warning</h4>
            <p className="text-xs text-red-700 leading-relaxed">
               NEVER give pets human pain relievers like Paracetamol or Ibuprofen. 
               These are extremely toxic and can be fatal to cats and dogs. 
               Always consult a licensed veterinarian.
            </p>
         </div>
      </div>
    </div>
  );
}

