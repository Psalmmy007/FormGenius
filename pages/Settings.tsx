import React from 'react';
import { Shield, Key, Bell, Moon, Sun, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <div className="max-w-2xl animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Manage your extension preferences</p>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm divide-y divide-gray-100 dark:divide-gray-700 overflow-hidden">
        
        {/* Item: Privacy */}
        <div className="p-6 flex items-start justify-between hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
          <div className="flex gap-4">
             <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
               <Shield size={20} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900 dark:text-white">Privacy & Security</h3>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage data encryption and permissions.</p>
             </div>
          </div>
          <button className="text-brand-600 dark:text-brand-400 font-medium text-sm hover:underline">Manage</button>
        </div>

        {/* Item: API */}
        <div className="p-6 flex items-start justify-between hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
          <div className="flex gap-4">
             <div className="p-2.5 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl">
               <Key size={20} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900 dark:text-white">API Configuration</h3>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Gemini API Key and Model settings.</p>
               <div className="mt-2 inline-flex items-center px-2 py-1 rounded bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-xs font-semibold border border-green-200 dark:border-green-800">
                 Gemini 3 Flash Preview
               </div>
             </div>
          </div>
          <button className="text-brand-600 dark:text-brand-400 font-medium text-sm hover:underline">Configure</button>
        </div>

        {/* Item: Notifications */}
        <div className="p-6 flex items-start justify-between hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
           <div className="flex gap-4">
             <div className="p-2.5 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl">
               <Bell size={20} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900 dark:text-white">Notifications</h3>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Alerts when forms are detected.</p>
             </div>
           </div>
           {/* Fake Toggle */}
           <div className="relative inline-block w-12 h-6 rounded-full bg-brand-400 cursor-pointer">
             <span className="absolute left-1 top-1 bg-black w-4 h-4 rounded-full translate-x-6"></span>
           </div>
        </div>

        {/* Item: Dark Mode */}
        <div className="p-6 flex items-start justify-between hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
           <div className="flex gap-4">
             <div className="p-2.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl">
               {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
             </div>
             <div>
               <h3 className="font-bold text-gray-900 dark:text-white">Dark Mode</h3>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Switch between light and dark themes.</p>
             </div>
           </div>
           
           <button 
             onClick={toggleTheme}
             className={`relative inline-block w-12 h-6 transition-colors duration-200 ease-in-out rounded-full cursor-pointer ${theme === 'dark' ? 'bg-brand-400' : 'bg-gray-300'}`}
           >
             <span className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`}></span>
           </button>
        </div>

      </div>

      <div className="mt-8 flex justify-center">
         <button 
           onClick={() => {
             if(confirm("Are you sure you want to clear all data? This cannot be undone.")) {
               localStorage.clear();
               window.location.reload();
             }
           }}
           className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
         >
           <Trash2 size={16} /> Clear All Local Data
         </button>
      </div>
      
      <div className="mt-4 text-center">
         <p className="text-xs text-gray-400">FormGenius AI v1.0.0 • Local Data Storage Only</p>
      </div>
    </div>
  );
};
