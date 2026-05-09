import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Heart, Activity, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Pet } from '../types';

export default function MyPets() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [pets, setPets] = useState<Pet[]>([
    {
      id: 'PET-001',
      name: 'Max',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      weight: 28,
      gender: 'Male',
      color: 'Golden',
      health: 'Healthy',
      diet: 'High Protein',
      environment: 'Home',
      activity: 'High',
      vaccinated: true,
      travelTime: 45,
      microchip: 'MC10293',
      ownerId: 'user1',
      bc: '0xf2a19e3c'
    },
    {
      id: 'PET-002',
      name: 'Luna',
      species: 'Cat',
      breed: 'Persian',
      age: 2,
      weight: 4.5,
      gender: 'Female',
      color: 'White',
      health: 'Check Due',
      diet: 'Balanced',
      environment: 'Indoor',
      activity: 'Medium',
      vaccinated: true,
      travelTime: 0,
      microchip: 'MC88291',
      ownerId: 'user1',
      bc: '0x7b3e2a9f'
    }
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#0f172a]">🐾 My Pets</h2>
          <p className="text-[#64748b] text-sm">Manage and track your pets' blockchain health records</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-[#0ea5e9] text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-sky-100 hover:bg-[#0284c7] transition-all"
        >
          <Plus size={18} />
          Register New Pet
        </button>
      </div>

      {showAddForm && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 rounded-[2rem] border border-sky-100 shadow-xl shadow-sky-50 space-y-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">Register New Pet</h3>
            <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
               <Plus className="rotate-45" size={24} />
            </button>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
             <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pet Name</label>
               <input type="text" placeholder="e.g. Max" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition-all" />
             </div>
             <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Species</label>
               <select className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition-all">
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Bird</option>
                  <option>Rabbit</option>
               </select>
             </div>
             <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Breed</label>
               <input type="text" placeholder="e.g. Beagle" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition-all" />
             </div>
          </div>
          <button className="w-full bg-sky-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-sky-100">
             🐾 Register & Save to Blockchain
          </button>
        </motion.div>
      )}

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search pets..." 
            className="w-full bg-white border border-[#e2e8f0] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 transition-all"
          />
        </div>
        <button className="p-2.5 bg-white border border-[#e2e8f0] rounded-xl text-gray-500 hover:bg-gray-50">
          <Filter size={18} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <motion.div 
            key={pet.id} 
            whileHover={{ y: -4 }}
            className="bg-white rounded-[2rem] border border-[#e2e8f0] overflow-hidden group shadow-sm hover:shadow-xl transition-all"
          >
            <div className="h-32 bg-gradient-to-br from-sky-400 to-blue-500 relative">
               <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="absolute bottom-0 left-6 translate-y-1/2 w-20 h-20 bg-white rounded-2xl border-4 border-white shadow-lg flex items-center justify-center text-4xl">
                 {pet.species === 'Dog' ? '🐶' : '🐱'}
               </div>
               <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${pet.health === 'Healthy' ? 'bg-emerald-500 text-white' : 'bg-yellow-500 text-white'}`}>
                    {pet.health}
                  </span>
               </div>
            </div>
            <div className="pt-12 p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{pet.name}</h3>
                  <p className="text-xs text-gray-400">{pet.breed} · {pet.age} yrs</p>
                </div>
                <button className="text-gray-300 hover:text-gray-600">
                  <MoreVertical size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 py-4 border-y border-gray-50">
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
                      <Heart size={14} />
                   </div>
                   <div className="text-[10px]">
                      <div className="font-bold">Vaccinated</div>
                      <div className="text-gray-400 font-medium">{pet.vaccinated ? 'Yes' : 'No'}</div>
                   </div>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
                      <Activity size={14} />
                   </div>
                   <div className="text-[10px]">
                      <div className="font-bold">Activity</div>
                      <div className="text-gray-400 font-medium">{pet.activity}</div>
                   </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                 <div className="flex items-center gap-1.5 text-sky-500 font-mono text-[9px]">
                    <ShieldCheck size={12} />
                    {pet.bc}
                 </div>
                 <div className="text-[9px] text-gray-400 flex items-center gap-1">
                   <Calendar size={10} />
                   ID: {pet.id}
                 </div>
              </div>
            </div>
          </motion.div>
        ))}

        <button 
          onClick={() => setShowAddForm(true)}
          className="border-2 border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center justify-center gap-3 text-gray-400 hover:border-sky-300 hover:text-sky-500 transition-all min-h-[350px]"
        >
          <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-sky-50">
            <Plus size={24} />
          </div>
          <span className="text-sm font-bold">Register Another Pet</span>
        </button>
      </div>
    </div>
  );
}

