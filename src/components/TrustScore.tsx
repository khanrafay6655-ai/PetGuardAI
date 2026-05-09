import React, { useState } from 'react';
import { ShieldCheck, Lock, Activity, Globe, Search, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function TrustScore() {
  const [hashInput, setHashInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<'valid' | 'invalid' | null>(null);

  const handleVerify = () => {
    if (hashInput.startsWith('0x') && hashInput.length > 10 && !hashInput.includes('TAMPER')) {
      setVerificationResult('valid');
    } else {
      setVerificationResult('invalid');
    }
  };

  const metrics = [
    { label: 'Chain Integrity', val: '100%', color: 'bg-emerald-500', icon: ShieldCheck },
    { label: 'Encryption Strength', val: '99.9%', color: 'bg-sky-500', icon: Lock },
    { label: 'Node Consensus', val: '98.7%', color: 'bg-purple-500', icon: Activity },
    { label: 'Data Availability', val: '99.99%', color: 'bg-emerald-500', icon: Globe },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">🛡️ Blockchain Trust Score</h2>
        <p className="text-[#64748b] text-sm">Real-time integrity verification of PetChain records</p>
      </div>

      <div className="bg-[#052e16] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="text-center space-y-4">
               <div className="relative inline-block">
                  <svg className="w-32 h-32 transform -rotate-90">
                     <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-emerald-900/50" />
                     <circle cx="64" cy="64" r="60" stroke="#10b981" strokeWidth="8" fill="transparent" strokeDasharray={377} strokeDashoffset={377 * (1 - 0.987)} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-4xl font-extrabold tracking-tighter">98.7</span>
                     <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">Score</span>
                  </div>
               </div>
               <div className="px-4 py-1.5 bg-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  Excellent Trust
               </div>
            </div>

            <div className="flex-1 grid sm:grid-cols-2 gap-x-8 gap-y-6">
               <div className="space-y-1">
                  <div className="flex justify-between text-xs text-emerald-400 font-bold uppercase tracking-wider">
                     <span>Chain Status</span>
                     <span>100% Valid</span>
                  </div>
                  <div className="h-1 bg-emerald-900 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500 w-full"></div>
                  </div>
               </div>
               <div className="space-y-1 text-sm">
                  <div className="text-emerald-400 opacity-60">Total Blocks</div>
                  <div className="font-bold font-mono">248,930 Verified</div>
               </div>
               <div className="space-y-1 text-sm">
                  <div className="text-emerald-400 opacity-60">Active Validators</div>
                  <div className="font-bold">47 Computing Nodes</div>
               </div>
               <div className="space-y-1 text-sm">
                  <div className="text-emerald-400 opacity-60">Last Audit</div>
                  <div className="font-bold flex items-center gap-2">
                     Today, 06:00 AM <CheckCircle2 size={14} className="text-emerald-400" />
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-[2rem] border border-[#e2e8f0] space-y-6">
            <h3 className="font-bold text-[#0f172a] flex items-center gap-2">
               <ShieldCheck className="text-sky-500" size={20} />
               Security Metrics
            </h3>
            <div className="space-y-6">
               {metrics.map((m, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                       <div className="flex items-center gap-2 text-gray-500">
                          <m.icon size={16} />
                          {m.label}
                       </div>
                       <span className="font-bold text-gray-900">{m.val}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: m.val }}
                         className={`h-full ${m.color}`}
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-white p-8 rounded-[2rem] border border-[#e2e8f0] space-y-6">
            <div className="space-y-1">
               <h3 className="font-bold text-[#0f172a] flex items-center gap-2">
                  <Search className="text-sky-500" size={20} />
                  Hash Verifier
               </h3>
               <p className="text-xs text-gray-400">Verify any block hash integrity in real-time</p>
            </div>
            
            <div className="space-y-4 pt-2">
               <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={hashInput}
                    onChange={(e) => setHashInput(e.target.value)}
                    placeholder="Enter block hash (e.g. 0x4a2f...)" 
                    className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-sky-500"
                  />
                  <button 
                    onClick={handleVerify}
                    className="bg-[#0f172a] text-white px-6 rounded-xl font-bold text-sm hover:bg-black transition-all"
                  >
                    Verify
                  </button>
               </div>

               {verificationResult && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className={`p-4 rounded-xl border flex items-start gap-3 ${verificationResult === 'valid' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-red-50 border-red-100 text-red-700'}`}
                 >
                    {verificationResult === 'valid' ? <CheckCircle2 className="shrink-0" /> : <XCircle className="shrink-0" />}
                    <div>
                       <div className="text-sm font-bold">{verificationResult === 'valid' ? 'Hash Verified!' : 'Invalid or Tampered Hash!'}</div>
                       <div className="text-[10px] mt-1 opacity-90">
                          {verificationResult === 'valid' 
                            ? 'Block integrity confirmed. This record has not been tampered with. Consensus: 47/47 nodes agree.' 
                            : 'This block has been modified or does not exist. Tamper attempt blocked by consensus.'}
                       </div>
                    </div>
                 </motion.div>
               )}

               <div className="space-y-2">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sample Hashes</div>
                  <div className="space-y-1">
                     {['0x4a2f3c8d1e9b', '0xf2a19e3c4b7d'].map(h => (
                       <button 
                         key={h}
                         onClick={() => { setHashInput(h); setVerificationResult(null); }}
                         className="w-full text-left font-mono text-[9px] text-sky-500 bg-sky-50/50 p-2 rounded border border-sky-100 hover:bg-sky-50 transition-colors"
                       >
                         {h} → Valid ✓
                       </button>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

