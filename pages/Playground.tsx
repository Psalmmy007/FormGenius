import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mapFormFields } from '../services/geminiService';
import { FormField } from '../types';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';

export const Playground: React.FC = () => {
  const { activePersonaId, personas, incrementStats } = useApp();
  const activePersona = personas.find(p => p.id === activePersonaId);

  const [isLoading, setIsLoading] = useState(false);
  const [filledData, setFilledData] = useState<Record<string, string>>({});

  // Mock Form Definition
  const formFields: FormField[] = [
    { id: 'app_fname', label: 'First Name', type: 'text', placeholder: 'e.g. Jane', value: '' },
    { id: 'app_lname', label: 'Last Name', type: 'text', placeholder: 'e.g. Doe', value: '' },
    { id: 'app_email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com', value: '' },
    { id: 'app_role', label: 'Desired Position', type: 'text', placeholder: 'Software Engineer', value: '' },
    { id: 'app_company', label: 'Current Company', type: 'text', placeholder: '', value: '' },
    { id: 'app_bio', label: 'Cover Letter / Bio', type: 'textarea', placeholder: 'Tell us about yourself...', value: '' },
  ];

  const handleMagicFill = async () => {
    if (!activePersona) {
      alert("Please select an active persona first!");
      return;
    }

    setIsLoading(true);
    try {
      const result = await mapFormFields(
        formFields, 
        activePersona.data,
        "https://careers.techgiant.com/apply/senior-engineer"
      );
      
      setFilledData(result);
      incrementStats(5); // Simulate 5 minutes saved
    } catch (e) {
      console.error(e);
      alert("AI failed to fill form");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFilledData({});
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <Sparkles className="text-brand-500" />
          Playground
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          This simulates a real website form. Click the "Auto-Fill with AI" button (simulating the extension overlay) to see Gemini fill it out.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* The Mock Browser/Form */}
        <div className="flex-1 w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden relative transition-colors duration-200">
          {/* Browser Toolbar Mock */}
          <div className="bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-3 flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 rounded-md px-3 py-1.5 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between border border-gray-200 dark:border-gray-700 shadow-inner">
              <span>https://careers.techgiant.com/apply/senior-engineer</span>
              <span className="text-green-600 dark:text-green-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Secure</span>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8 relative">
            
            {/* Simulation of Extension Overlay Button */}
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={handleMagicFill}
                disabled={isLoading}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-300 to-brand-500 text-black px-4 py-2 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 font-bold text-sm disabled:opacity-70 border border-brand-400"
              >
                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {isLoading ? "Analyzing..." : "Auto-Fill with AI"}
              </button>
            </div>

            <div className="mb-8 border-b border-gray-100 dark:border-gray-700 pb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Senior React Engineer</h2>
              <p className="text-gray-500 dark:text-gray-400">TechGiant Inc. • San Francisco, CA</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">First Name <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    className={`w-full p-2.5 rounded-lg border ${filledData['app_fname'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none transition-colors`}
                    placeholder="Jane"
                    value={filledData['app_fname'] || ''}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Last Name <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    className={`w-full p-2.5 rounded-lg border ${filledData['app_lname'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none transition-colors`}
                    placeholder="Doe"
                    value={filledData['app_lname'] || ''}
                    readOnly
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address <span className="text-red-500">*</span></label>
                <input 
                  type="email" 
                  className={`w-full p-2.5 rounded-lg border ${filledData['app_email'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none transition-colors`}
                  placeholder="jane@example.com"
                  value={filledData['app_email'] || ''}
                  readOnly
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Desired Position</label>
                  <input 
                    type="text" 
                    className={`w-full p-2.5 rounded-lg border ${filledData['app_role'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none transition-colors`}
                    placeholder="Software Engineer"
                    value={filledData['app_role'] || ''}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Current Company</label>
                  <input 
                    type="text" 
                    className={`w-full p-2.5 rounded-lg border ${filledData['app_company'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none transition-colors`}
                    placeholder="Acme Corp"
                    value={filledData['app_company'] || ''}
                    readOnly
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Cover Letter</label>
                <textarea 
                  className={`w-full p-3 rounded-lg border ${filledData['app_bio'] ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'} text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-400 outline-none h-32 transition-colors resize-none`}
                  placeholder="Tell us why you're a great fit..."
                  value={filledData['app_bio'] || ''}
                  readOnly
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button 
                  onClick={handleReset}
                  className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                   <RefreshCw size={14} /> Reset Form
                </button>
                <button className="bg-gray-900 dark:bg-white text-white dark:text-black px-8 py-2.5 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 shadow-md transition">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Context Sidebar */}
        <div className="w-full lg:w-72 space-y-4">
           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
             <h3 className="font-bold text-gray-900 dark:text-white mb-2">How it works</h3>
             <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
               <li>The extension detects fields in the DOM.</li>
               <li>It sends field IDs + Your Persona to <strong>Gemini</strong>.</li>
               <li>AI intelligently maps your data to the fields, handling formats and context.</li>
               <li>Privacy-first: Only the specific form fields are processed.</li>
             </ul>
           </div>

           {activePersona && (
             <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-xl border border-brand-200 dark:border-brand-800">
               <h3 className="font-bold text-gray-900 dark:text-brand-200 mb-2">Active Persona</h3>
               <div className="flex items-center gap-2 mb-2">
                 <span className="text-xl">{activePersona.avatar}</span>
                 <span className="font-medium text-brand-900 dark:text-brand-300">{activePersona.name}</span>
               </div>
               <div className="text-xs text-brand-800 dark:text-brand-400 space-y-1">
                 <p><strong>Email:</strong> {activePersona.data.email}</p>
                 <p><strong>Role:</strong> {activePersona.data.jobTitle}</p>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
