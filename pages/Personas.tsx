import React from 'react';
import { useApp } from '../context/AppContext';
import { Edit2, Trash2, Plus, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Personas: React.FC = () => {
  const { personas, activePersonaId, setActivePersona, deletePersona } = useApp();

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Personas</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your profiles for different contexts</p>
        </div>
        <Link 
          to="/onboarding"
          className="flex items-center gap-2 bg-brand-400 text-black px-5 py-2.5 rounded-xl font-bold hover:bg-brand-500 transition shadow-sm shadow-brand-200 dark:shadow-none"
        >
          <Plus size={18} />
          New Persona
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {personas.map((persona) => {
          const isActive = activePersonaId === persona.id;
          return (
            <div 
              key={persona.id}
              onClick={() => setActivePersona(persona.id)}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden group hover:shadow-lg ${
                isActive 
                  ? 'border-brand-400 ring-2 ring-brand-100 dark:ring-brand-900 shadow-md' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-brand-300 dark:hover:border-brand-700'
              }`}
            >
              {isActive && (
                <div className="absolute top-3 right-3 bg-brand-400 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Check size={12} /> Active
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 flex items-center justify-center text-3xl shadow-inner dark:shadow-none">
                    {persona.avatar}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{persona.name}</h3>
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 capitalize mt-1">
                      {persona.category}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-20 text-gray-400 dark:text-gray-500 text-xs uppercase font-semibold">Email</span>
                    <span className="truncate font-medium text-gray-900 dark:text-gray-200">{persona.data.email}</span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-20 text-gray-400 dark:text-gray-500 text-xs uppercase font-semibold">Role</span>
                    <span className="truncate font-medium text-gray-900 dark:text-gray-200">{persona.data.jobTitle || '-'}</span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-20 text-gray-400 dark:text-gray-500 text-xs uppercase font-semibold">Company</span>
                    <span className="truncate font-medium text-gray-900 dark:text-gray-200">{persona.data.company || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-750 p-3 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition">
                   <Edit2 size={16} />
                 </button>
                 <button 
                  onClick={(e) => { e.stopPropagation(); deletePersona(persona.id); }}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition"
                 >
                   <Trash2 size={16} />
                 </button>
              </div>
            </div>
          );
        })}

        {/* Add New Placeholder */}
        <Link 
          to="/onboarding"
          className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center p-6 text-gray-400 dark:text-gray-500 hover:border-brand-400 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition duration-300 min-h-[280px]"
        >
          <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center mb-4 group-hover:bg-white dark:group-hover:bg-gray-700 group-hover:shadow-md transition">
            <Plus size={32} />
          </div>
          <span className="font-medium">Create New Persona</span>
        </Link>
      </div>
    </div>
  );
};
