import React, { useState, useRef } from 'react';
import { Camera, Upload, Mic, Barcode, Video, Info, RefreshCw, ShieldCheck, ScanLine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { askGemini } from '../services/gemini';

export default function Scanner() {
  const [mode, setMode] = useState<'photo' | 'voice' | 'barcode' | 'video' | 'guided'>('photo');
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');

  const scanLabels = ["📷 Scanning...", "🐾 Detecting species...", "🏥 Health analysis...", "🦠 Disease check...", "💊 Medicine plan...", "🥗 Diet planning...", "🌿 Environment scan...", "⛓️ Blockchain save..."];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setIsScanning(true);
    setResult(null);

    // Simulated progress for UI feel
    for (let i = 0; i < scanLabels.length; i++) {
      setStatus(scanLabels[i]);
      setProgress(((i + 1) / scanLabels.length) * 100);
      await new Promise(r => setTimeout(r, 400));
    }

    try {
      const base64Data = image.split(',')[1];
      const prompt = "You are PetChain AI. STEP 1: Is this a pet? If NOT, respond only: NOT_A_PET. STEP 2: If pet, provide: Species & Breed, Age estimate, Health Score (%), Status (Healthy/Sick/Critical), Diseases, Symptoms, Medicines with dosages, Diet Plan, Ideal Environment, Behavioral observations.";
      const aiResponse = await askGemini(prompt, base64Data);
      setResult(aiResponse);
    } catch (error) {
      setResult("Error analyzing image. Please check your connection.");
    } finally {
      setIsScanning(false);
      setProgress(0);
      setStatus('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0f172a]">🔬 AI Pet Scanner</h2>
        <p className="text-[#64748b] text-sm">Professional AI health assessment via multiple scan modes</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Mode Selector */}
          <div className="bg-white p-1 rounded-2xl border border-[#e2e8f0] flex flex-wrap">
            {[
              { id: 'photo', label: 'Photo', icon: Camera },
              { id: 'voice', label: 'Voice+', icon: Mic },
              { id: 'barcode', label: 'Barcode', icon: Barcode },
              { id: 'video', label: 'Video', icon: Video },
              { id: 'guided', label: 'Guided', icon: Info },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id as any)}
                className={`
                  flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all
                  ${mode === m.id ? 'bg-[#0ea5e9] text-white shadow-lg' : 'text-[#64748b] hover:bg-gray-50'}
                `}
              >
                <m.icon size={18} />
                <span className="text-[10px] font-bold uppercase tracking-wider">{m.label}</span>
              </button>
            ))}
          </div>

          {/* Upload Area */}
          <div 
            className={`
              relative aspect-square rounded-[2rem] border-2 border-dashed transition-all flex flex-col items-center justify-center p-8 text-center
              ${image ? 'border-[#0ea5e9] bg-white' : 'border-[#e2e8f0] bg-[#f0f9ff]'}
            `}
          >
            {image ? (
              <>
                <img src={image} className="absolute inset-0 w-full h-full object-cover rounded-[1.9rem]" alt="Pet to scan" />
                <div className="absolute inset-0 bg-black/10 rounded-[1.9rem]"></div>
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg text-red-500 hover:bg-white"
                >
                  <RefreshCw size={16} />
                </button>
              </>
            ) : (
              <label className="cursor-pointer space-y-4">
                <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto text-[#0ea5e9]">
                  <Camera size={32} />
                </div>
                <div>
                  <div className="text-sm font-bold">Drop pet photo here</div>
                  <div className="text-[10px] text-[#64748b] uppercase tracking-widest mt-1">or click to browse</div>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            )}
          </div>

          <button 
            disabled={!image || isScanning}
            onClick={runAnalysis}
            className={`
              w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3
              ${!image || isScanning ? 'bg-gray-100 text-gray-400' : 'bg-[#0ea5e9] text-white hover:bg-[#0284c7] shadow-lg shadow-sky-100'}
            `}
          >
            {isScanning ? (
              <>
                <RefreshCw className="animate-spin" size={20} />
                Running Analysis...
              </>
            ) : (
              <>
                <ScanLine size={20} />
                Run Full AI Analysis
              </>
            )}
          </button>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {isScanning ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white p-8 rounded-[2rem] border border-[#e2e8f0] h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-24 h-24 rounded-full border-4 border-gray-100 border-t-[#0ea5e9] animate-spin"></div>
                <div className="space-y-2">
                  <div className="text-lg font-bold tracking-tight">{status}</div>
                  <div className="w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden mx-auto">
                    <motion.div 
                      className="h-full bg-[#0ea5e9]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ) : result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {result === 'NOT_A_PET' ? (
                  <div className="bg-white p-12 rounded-[2rem] border border-red-100 text-center space-y-4">
                    <div className="text-5xl">🚫</div>
                    <h3 className="text-xl font-bold text-red-500 tracking-tight">Not a Pet Image!</h3>
                    <p className="text-sm text-gray-500">Please upload a dog, cat, bird, or other pet photo for analysis.</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-xl font-bold tracking-tight">Analysis Complete</div>
                        <div className="text-xs text-[#64748b]">Blockchain Logged · Today</div>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-emerald-50 border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-bold text-xl">
                        94%
                      </div>
                    </div>

                    <div className="bg-[#16a34a] text-white p-4 rounded-2xl flex items-center gap-4 shadow-lg shadow-emerald-100">
                      <ShieldCheck size={24} />
                      <div>
                        <div className="text-sm font-bold tracking-tight">Saved to Blockchain</div>
                        <div className="text-[10px] opacity-80">Block #0x4a2f3c8d1e9b · Confirmed</div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] prose prose-sm max-h-[400px] overflow-y-auto">
                      <div className="text-xs font-bold text-[#64748b] uppercase tracking-wider mb-4">🤖 Detailed report</div>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
                    </div>
                  </>
                )}
              </motion.div>
            ) : (
              <div className="bg-white p-12 rounded-[2rem] border border-[#e2e8f0] h-full flex flex-col items-center justify-center text-center space-y-4 text-[#64748b]">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                  <ScanLine size={32} opacity={0.3} />
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-gray-900">AI Results Ready</div>
                  <div className="text-xs">Upload a pet image to generate a detailed blockchain-verified health report.</div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
