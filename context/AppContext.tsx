import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, Persona, DailyStat } from '../types';
import { INITIAL_PERSONAS } from '../constants';

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // --- Theme State ---
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('formgenius_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('formgenius_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // --- Data State ---
  const [personas, setPersonas] = useState<Persona[]>(() => {
    const saved = localStorage.getItem('formgenius_personas');
    return saved ? JSON.parse(saved) : INITIAL_PERSONAS;
  });

  const [activePersonaId, setActivePersonaId] = useState<string | null>(personas[0]?.id || null);
  
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('formgenius_stats');
    return saved ? JSON.parse(saved) : { formsFilled: 0, timeSavedMinutes: 0 };
  });

  const [dailyStats, setDailyStats] = useState<DailyStat[]>(() => {
    const saved = localStorage.getItem('formgenius_daily_stats');
    if (saved) return JSON.parse(saved);
    
    // Generate last 7 days with 0 data if new
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0]; // YYYY-MM-DD
      days.push({ date: dateStr, formsFilled: 0, timeSavedMinutes: 0 });
    }
    return days;
  });

  // --- Persistence Effects ---
  useEffect(() => {
    localStorage.setItem('formgenius_personas', JSON.stringify(personas));
  }, [personas]);

  useEffect(() => {
    localStorage.setItem('formgenius_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('formgenius_daily_stats', JSON.stringify(dailyStats));
  }, [dailyStats]);

  // --- Actions ---
  const addPersona = (persona: Persona) => {
    setPersonas(prev => [...prev, persona]);
    if (!activePersonaId) setActivePersonaId(persona.id);
  };

  const updatePersona = (id: string, data: Partial<Persona>) => {
    setPersonas(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const deletePersona = (id: string) => {
    setPersonas(prev => prev.filter(p => p.id !== id));
    if (activePersonaId === id) {
      setActivePersonaId(null);
    }
  };

  const incrementStats = (savedMins: number) => {
    const today = new Date().toISOString().split('T')[0];

    // Update Totals
    setStats(prev => ({
      formsFilled: prev.formsFilled + 1,
      timeSavedMinutes: prev.timeSavedMinutes + savedMins
    }));

    // Update Daily History
    setDailyStats(prev => {
      const newStats = [...prev];
      const todayIndex = newStats.findIndex(d => d.date === today);
      
      if (todayIndex >= 0) {
        newStats[todayIndex] = {
          ...newStats[todayIndex],
          formsFilled: newStats[todayIndex].formsFilled + 1,
          timeSavedMinutes: newStats[todayIndex].timeSavedMinutes + savedMins
        };
      } else {
        // If today not found (e.g. new day), add it and remove oldest
        newStats.push({ date: today, formsFilled: 1, timeSavedMinutes: savedMins });
        if (newStats.length > 7) newStats.shift();
      }
      return newStats;
    });
  };

  return (
    <AppContext.Provider value={{
      personas,
      activePersonaId,
      addPersona,
      setActivePersona: setActivePersonaId,
      updatePersona,
      deletePersona,
      stats,
      dailyStats,
      incrementStats,
      theme,
      toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};