import React from 'react';
import { Mail, Lock, Github, Chrome, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl shadow-sky-100 border border-sky-50 overflow-hidden flex flex-col md:flex-row">
         
         <div className="flex-1 p-12 space-y-8">
            <div className="space-y-2">
               <h2 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Welcome Back</h2>
               <p className="text-sm text-[#64748b] font-medium">Access your pet's blockchain records</p>
            </div>

            <div className="space-y-4">
               <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Email Address</label>
                  <div className="relative group">
                     <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-sky-500 transition-colors" size={18} />
                     <input 
                        type="email" 
                        placeholder="name@company.com" 
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-inner" 
                     />
                  </div>
               </div>

               <div className="space-y-1.5">
                  <div className="flex justify-between items-center px-1">
                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                     <button className="text-[10px] font-bold text-sky-500 hover:text-sky-600 uppercase tracking-widest">Forgot?</button>
                  </div>
                  <div className="relative group">
                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-sky-500 transition-colors" size={18} />
                     <input 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-inner" 
                     />
                  </div>
               </div>
            </div>

            <button 
               onClick={onLogin}
               className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 group hover:bg-black transition-all shadow-xl shadow-slate-200"
            >
               Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="relative">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
               <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold text-gray-400 bg-white px-4">Or continue with</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <button className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-all font-bold text-xs">
                  <Chrome size={16} className="text-red-500" /> Google
               </button>
               <button className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-all font-bold text-xs">
                  <Github size={16} /> GitHub
               </button>
            </div>
         </div>

         <div className="hidden md:flex flex-1 bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 p-12 text-white flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#fff,transparent)]"></div>
            <div className="relative z-10 space-y-6">
               <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={32} />
               </div>
               <div className="space-y-4">
                  <h3 className="text-3xl font-extrabold leading-tight tracking-tight">The Future of Pet Care is Here.</h3>
                  <p className="text-sm opacity-80 font-medium leading-relaxed">
                     Decentralized records, AI-powered health monitoring, and global logistics tracking — all in one place.
                  </p>
               </div>
            </div>
            
            <div className="relative z-10 pt-12">
               <div className="bg-white/10 p-6 rounded-3xl border border-white/10 space-y-4 backdrop-blur-md">
                  <div className="flex gap-1">
                     {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-xs font-medium italic opacity-90">
                     "Setting up Max's profile took 2 minutes. The AI health scanner is literally magic. Highly recommend!"
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                     <div className="w-8 h-8 rounded-full bg-white/20"></div>
                     <span className="text-[10px] font-bold uppercase tracking-widest">Sarah J. · Golden Retriever Owner</span>
                  </div>
               </div>
            </div>
         </div>

      </div>
    </div>
  );
}

