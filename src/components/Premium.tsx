import React from 'react';
import { Star, CheckCircle2, ShieldCheck, Zap, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Premium() {
  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      desc: 'Essential blockchain tracking for your pet.',
      features: ['1 Pet Profile', 'Basic AI Health Scanner', 'Public Global Database Access', 'Vaccine Reminders'],
      color: 'bg-white',
      border: 'border-gray-100',
      text: 'text-gray-900',
      btn: 'bg-gray-100 text-gray-500 hover:bg-gray-200'
    },
    {
      name: 'Pro',
      price: '$9.99',
      sub: '/mo',
      popular: true,
      desc: 'Advanced AI insights and unlimited tracking.',
      features: ['Unlimited Pet Profiles', 'Advanced AI Diagnostic Scanner', 'Dr. PetChain AI Chatbot (Priority)', 'Real-time GPS & Stress Tracking', 'Priority Support'],
      color: 'bg-sky-500',
      border: 'border-sky-400',
      text: 'text-white',
      btn: 'bg-white text-sky-600 hover:scale-[1.02]'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'For clinics, shelters, and logistics companies.',
      features: ['White-labeled Blockchain Ledger', 'API Access for External Logs', 'Bulk Shipment Monitoring', 'Custom Validator Node Setup', 'Dedicated Account Manager'],
      color: 'bg-[#0f172a]',
      border: 'border-slate-800',
      text: 'text-white',
      btn: 'bg-sky-500 text-white hover:bg-sky-600 shadow-lg shadow-sky-500/20'
    }
  ];

  return (
    <div className="space-y-12 max-w-6xl mx-auto pb-12">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Upgrade to PetChain Premium</h2>
        <p className="text-[#64748b] text-sm max-w-xl mx-auto">
           Unlock advanced AI diagnostics, real-time stress monitoring, and become a part of the global pet health network.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div 
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`
               relative p-8 rounded-[2.5rem] border ${plan.border} ${plan.color} ${plan.text}
               shadow-xl shadow-gray-100 flex flex-col h-full
               ${plan.popular ? 'scale-105 z-10' : ''}
            `}
          >
             {plan.popular && (
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-sky-200">
                  Most Popular
               </div>
             )}

             <div className="space-y-4 mb-8">
                <div className="text-xs font-bold uppercase tracking-widest opacity-60">{plan.name}</div>
                <div className="flex items-baseline gap-1">
                   <span className="text-4xl font-extrabold tracking-tighter">{plan.price}</span>
                   {plan.sub && <span className="text-sm opacity-60 font-bold">{plan.sub}</span>}
                </div>
                <p className="text-sm opacity-80 font-medium leading-relaxed">{plan.desc}</p>
             </div>

             <div className="space-y-4 flex-1">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                     <CheckCircle2 size={18} className={`shrink-0 ${plan.popular ? 'text-white' : 'text-sky-500'}`} />
                     <span className="text-sm font-medium">{feat}</span>
                  </div>
                ))}
             </div>

             <button className={`mt-10 w-full py-4 rounded-2xl font-bold text-sm transition-all ${plan.btn}`}>
                Get Started with {plan.name}
             </button>
          </motion.div>
        ))}
      </div>

      <div className="bg-sky-50 p-8 rounded-[2.5rem] border border-sky-100 flex flex-col md:flex-row items-center gap-8">
         <div className="flex -space-x-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-sky-200 overflow-hidden shadow-sm">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" className="w-full h-full object-cover" />
              </div>
            ))}
         </div>
         <div className="space-y-1 text-center md:text-left flex-1">
            <h4 className="font-bold text-sky-900 flex items-center justify-center md:justify-start gap-2">
               <Heart size={18} className="text-pink-500" /> Trusted by 5,000+ Pet Owners
            </h4>
            <p className="text-xs text-sky-700 leading-relaxed max-w-lg">
               "PetChain Pro saved us a lot of stress during Charlie's transport. The real-time behavior alerts were incredible!"
            </p>
         </div>
         <div className="flex gap-4">
            <ShieldCheck size={40} className="text-sky-200" />
            <Zap size={40} className="text-sky-200" />
         </div>
      </div>
    </div>
  );
}

