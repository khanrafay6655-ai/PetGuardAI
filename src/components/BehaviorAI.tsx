import React, { useState } from 'react';
import { Brain, Smile, Activity, Target, Zap, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function BehaviorAI() {
  const [activeTab, setActiveTab] = useState<'insights' | 'mood' | 'patterns'>('insights');

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">🧠 AI Behavioral Insights</h2>
        <p className="text-[#64748b] text-sm">Deep analysis of your pet's mood and activity patterns</p>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-purple-100">
         <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
            <Brain size={32} />
         </div>
         <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold tracking-tight">Advanced Cognitive Analysis</h3>
            <p className="text-sm opacity-80 max-w-lg">AI-powered tracking of movement, social interaction, and physiological indicators to assess mental wellbeing.</p>
         </div>
         <div className="ml-auto px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold border border-white/20">
            Powered by Claude 3.5 Sonnet
         </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
         {[
           { id: 'insights', label: 'AI Insights', icon: Zap },
           { id: 'mood', label: 'Mood Tracker', icon: Smile },
           { id: 'patterns', label: 'Patterns', icon: Activity },
         ].map(tab => (
           <button
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`
               flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap
               ${activeTab === tab.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-100' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'}
             `}
           >
             <tab.icon size={16} />
             {tab.label}
           </button>
         ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         <div className="md:col-span-2 space-y-6">
            {activeTab === 'insights' && (
              <div className="space-y-4">
                 {[
                   { 
                     title: 'Max is at peak happiness', 
                     time: 'Today, 09:15 AM', 
                     desc: 'Elevated tail movement frequency (+34% vs baseline) and increased social interaction detected.',
                     icon: Smile,
                     color: 'text-emerald-500',
                     bg: 'bg-emerald-50'
                   },
                   { 
                     title: 'Mild separation anxiety pattern', 
                     time: 'Detected last 3 days', 
                     desc: 'Increased vocalization noted between 8:00 AM - 10:00 AM. Routine stabilization recommended.',
                     icon: Clock,
                     color: 'text-yellow-500',
                     bg: 'bg-yellow-50'
                   }
                 ].map((insight, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3"
                   >
                     <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${insight.bg} ${insight.color} rounded-xl flex items-center justify-center`}>
                           <insight.icon size={20} />
                        </div>
                        <div>
                           <div className="text-sm font-bold tracking-tight">{insight.title}</div>
                           <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{insight.time}</div>
                        </div>
                     </div>
                     <p className="text-xs text-gray-600 leading-relaxed">{insight.desc}</p>
                   </motion.div>
                 ))}
              </div>
            )}

            {activeTab === 'mood' && (
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 min-h-[300px] flex items-center justify-center">
                 <div className="text-center space-y-4">
                    <Activity className="text-purple-200 mx-auto" size={64} />
                    <div className="space-y-1">
                       <div className="font-bold text-gray-900">Mood Timeline</div>
                       <p className="text-xs text-gray-400">Sync with pet wearable to see real-time mood charts.</p>
                    </div>
                 </div>
              </div>
            )}
         </div>

         <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4 shadow-sm">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Target size={14} className="text-purple-500" /> AI Goal
               </h3>
               <div className="space-y-4">
                  <div className="space-y-2">
                     <div className="flex justify-between text-xs font-bold">
                        <span>Daily Playtime</span>
                        <span>45/60 min</span>
                     </div>
                     <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 w-[75%]"></div>
                     </div>
                  </div>
                  <div className="space-y-2">
                     <div className="flex justify-between text-xs font-bold">
                        <span>Social Interaction</span>
                        <span>12 interactions</span>
                     </div>
                     <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[90%]"></div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-3xl border border-purple-100 space-y-4">
               <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-purple-600 shadow-sm">
                  <Brain size={20} />
               </div>
               <div className="space-y-1">
                  <div className="text-sm font-bold text-purple-900">Training Tip</div>
                  <p className="text-[11px] text-purple-700 leading-relaxed">
                     Based on yesterday's high activity, today is ideal for learning new complex commands. 
                     Try 'fetch by name'.
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

