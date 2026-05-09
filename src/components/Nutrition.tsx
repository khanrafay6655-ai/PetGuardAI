import React, { useState } from 'react';
import { Salad, Zap, Heart, AlertOctagon, Utensils, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Nutrition() {
  const [selected, setSelected] = useState<string | null>('Proteins');

  const data = {
    'Proteins': {
      icon: Utensils,
      color: 'text-orange-500',
      bg: 'bg-orange-50',
      rows: [
        { label: 'Chicken Breast (boiled)', val: 'Best lean protein' },
        { label: 'Salmon (cooked)', val: 'Protein + Omega-3' },
        { label: 'Eggs (cooked)', val: 'Complete amino acids' }
      ]
    },
    'Vitamins': {
      icon: Star,
      color: 'text-yellow-500',
      bg: 'bg-yellow-50',
      rows: [
        { label: 'Vitamin A', val: 'Fish oil, carrots — Vision, skin' },
        { label: 'Vitamin D', val: 'Fatty fish — Bone health' }
      ]
    },
    'Toxic Foods': {
      icon: AlertOctagon,
      color: 'text-red-500',
      bg: 'bg-red-50',
      rows: [
        { label: 'Chocolate', val: 'FATAL' },
        { label: 'Onion & Garlic', val: 'TOXIC' },
        { label: 'Grapes & Raisins', val: 'Kidney failure' }
      ],
      warn: 'If your pet ingests any of these, contact emergency vet immediately.'
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">🥗 Nutrition Planner</h2>
        <p className="text-[#64748b] text-sm">Complete dietary guidance for optimal pet health</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
         {Object.entries(data).map(([key, item]) => (
           <button
             key={key}
             onClick={() => setSelected(key)}
             className={`
               p-6 rounded-[2rem] border transition-all flex flex-col items-center gap-3 text-center
               ${selected === key ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-100' : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'}
             `}
           >
             <item.icon size={28} />
             <span className="text-xs font-bold uppercase tracking-widest">{key}</span>
           </button>
         ))}
      </div>

      {selected && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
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
                   <span className={`font-medium ${selected === 'Toxic Foods' ? 'text-red-500' : 'text-gray-400'}`}>{row.val}</span>
                </div>
              ))}
           </div>

           {data[selected as keyof typeof data].warn && (
             <div className="flex gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs">
                <AlertOctagon className="shrink-0" size={16} />
                <p className="font-medium">{data[selected as keyof typeof data].warn}</p>
             </div>
           )}
        </motion.div>
      )}

      <div className="bg-sky-50 p-8 rounded-[2.5rem] border border-sky-100 space-y-4">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-sky-500 shadow-sm">
               <Zap size={20} />
            </div>
            <h4 className="font-bold text-sky-900 tracking-tight">AI Dietary Customization</h4>
         </div>
         <p className="text-sm text-sky-700 leading-relaxed max-w-2xl">
            Our AI analyzes your pet's breed, life stage, and weight to generate a perfect caloric distribution. 
            <strong> Scan a Pet</strong> to get started with a personalized meal plan.
         </p>
      </div>
    </div>
  );
}

