import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Languages, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { askGemini } from '../services/gemini';
import { Message } from '../types';

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await askGemini(`You are Dr. PetChain AI — a professional veterinary assistant. Give health advice for pets. Always add a disclaimer that you are an AI and the user should consult a real vet for emergencies. Respond in the same language as the user. Context: ${input}`);
      const assistantMsg: Message = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting to my knowledge base. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-180px)] flex flex-col bg-white rounded-[2rem] border border-[#e2e8f0] shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#e2e8f0] flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
            <Bot size={22} />
          </div>
          <div>
            <div className="text-sm font-bold">Dr. PetChain AI</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Online · Multilingual</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1 bg-sky-50 text-[#0ea5e9] rounded-full text-[10px] font-bold border border-sky-100 flex items-center gap-1.5">
             <Languages size={12} /> 50+ Languages
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[#64748b]">
             <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center text-purple-200">
                <Sparkles size={40} />
             </div>
             <div className="max-w-xs space-y-1">
                <div className="text-lg font-bold text-gray-900">How can I help?</div>
                <p className="text-sm">I'm your AI veterinary assistant. Ask me anything about your pet's health, diet, or behavior.</p>
             </div>
             <div className="flex flex-wrap justify-center gap-2 pt-4">
                {['Is chocolate toxic?', 'Cat eating grass?', 'Puppy vaccination?'].map(q => (
                  <button 
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="px-4 py-2 bg-white border border-gray-100 rounded-full text-xs font-medium hover:border-sky-300 hover:text-sky-600 transition-all shadow-sm"
                  >
                    {q}
                  </button>
                ))}
             </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-white ${msg.role === 'user' ? 'bg-[#0ea5e9]' : 'bg-purple-100 text-purple-600'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`
                p-4 rounded-2xl text-sm leading-relaxed shadow-sm
                ${msg.role === 'user' 
                  ? 'bg-[#0ea5e9] text-white rounded-tr-none' 
                  : 'bg-white text-[#0f172a] rounded-tl-none border border-gray-100'}
              `}>
                {msg.content}
                {msg.role === 'assistant' && (
                  <div className="mt-3 pt-3 border-t border-gray-50 text-[10px] text-gray-400 italic">
                    ⚕️ AI advice is informational. Consult a licensed vet for diagnosis.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
              <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-[#e2e8f0] bg-white">
        <div className="flex gap-2 max-w-3xl mx-auto">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="flex-1 bg-gray-50 border border-[#e2e8f0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0ea5e9] transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center transition-all
              ${!input.trim() || isTyping ? 'bg-gray-100 text-gray-400' : 'bg-[#0ea5e9] text-white shadow-lg hover:bg-[#0284c7]'}
            `}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
