/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ScanLine, 
  MessageSquare, 
  PawPrint, 
  Truck, 
  ShieldCheck, 
  BrainIcon, 
  Pill, 
  Salad, 
  Bell, 
  Database, 
  Star, 
  User,
  AlertCircle,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import Chatbot from './components/Chatbot';
import MyPets from './components/MyPets';
import Logistics from './components/Logistics';
import TrustScore from './components/TrustScore';
import BehaviorAI from './components/BehaviorAI';
import Medicine from './components/Medicine';
import Nutrition from './components/Nutrition';
import Alerts from './components/Alerts';
import PetDatabase from './components/PetDatabase';
import Premium from './components/Premium';
import Login from './components/Login';

type Page = 
  | 'dashboard' 
  | 'scan' 
  | 'chatbot' 
  | 'pets' 
  | 'logistics' 
  | 'trust' 
  | 'behavior' 
  | 'medicine' 
  | 'nutrition' 
  | 'alerts' 
  | 'database' 
  | 'premium' 
  | 'login';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scan', label: 'AI Scanner', icon: ScanLine, tag: 'NEW' },
    { id: 'chatbot', label: 'AI Vet Chat', icon: MessageSquare, tag: 'Live' },
    { id: 'pets', label: 'My Pets', icon: PawPrint },
    { id: 'logistics', label: 'Logistics Timeline', icon: Truck, tag: 'NEW' },
    { id: 'trust', label: 'Trust Score', icon: ShieldCheck, tag: '98.7' },
    { id: 'behavior', label: 'AI Behavior', icon: BrainIcon, tag: 'AI' },
    { id: 'medicine', label: 'Medicine', icon: Pill },
    { id: 'nutrition', label: 'Nutrition', icon: Salad },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'database', label: 'Pet Database', icon: Database },
    { id: 'premium', label: 'Premium', icon: Star },
    { id: 'login', label: 'Account', icon: User },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'scan': return <Scanner />;
      case 'chatbot': return <Chatbot />;
      case 'pets': return <MyPets />;
      case 'logistics': return <Logistics />;
      case 'trust': return <TrustScore />;
      case 'behavior': return <BehaviorAI />;
      case 'medicine': return <Medicine />;
      case 'nutrition': return <Nutrition />;
      case 'alerts': return <Alerts />;
      case 'database': return <PetDatabase />;
      case 'premium': return <Premium />;
      case 'login': return <Login onLogin={() => setCurrentPage('dashboard')} />;
      default: return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-[#0f172a] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#e2e8f0] transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="flex items-center gap-3 p-6 border-b border-[#e2e8f0]">
          <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-lg flex items-center justify-center text-white shadow-sm">
            <PawPrint size={18} />
          </div>
          <span className="font-bold text-xl tracking-tight text-[#0ea5e9]">
            Pet<span className="text-[#0f172a] font-extralight italic">Chain</span>
          </span>
        </div>

        <nav className="p-4 space-y-1 h-[calc(100vh-80px)] overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id as Page);
                if (window.innerWidth < 768) setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${currentPage === item.id 
                  ? 'bg-[#0ea5e9] text-white shadow-md shadow-sky-100' 
                  : 'text-[#64748b] hover:bg-[#f0f9ff] hover:text-[#0ea5e9]'}
              `}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                {item.label}
              </div>
              {item.tag && (
                <span className={`
                  px-2 py-0.5 rounded-full text-[10px] font-bold
                  ${currentPage === item.id ? 'bg-white/20 text-white' : 'bg-[#e0f2fe] text-[#0284c7]'}
                `}>
                  {item.tag}
                </span>
              )}
            </button>
          ))}
          
          <div className="pt-6">
            <button 
              onClick={() => setCurrentPage('chatbot')}
              className="w-full bg-red-50 text-red-600 border border-red-100 px-3 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
            >
              <AlertCircle size={18} />
              Emergency Vet
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#e2e8f0] flex items-center px-6 justify-between shrink-0">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex-1 px-4">
            <h1 className="text-lg font-bold capitalize">{currentPage.replace('-', ' ')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold">Ahmed Khan</span>
              <span className="text-xs text-[#64748b]">Pet Parent</span>
            </div>
            <div className="w-10 h-10 bg-[#e0f2fe] rounded-full overflow-hidden border border-[#0ea5e9] flex items-center justify-center text-[#0ea5e9] font-bold">
              AK
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

