export interface PersonaData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  jobTitle: string;
  company: string;
  bio: string;
  linkedin?: string;
  website?: string;
  skills?: string[];
}

export interface Persona {
  id: string;
  name: string;
  category: 'professional' | 'personal' | 'creative';
  data: PersonaData;
  avatar: string; // URL or emoji char
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface FormField {
  id: string;
  label: string;
  type: string;
  placeholder?: string;
  value: string;
  options?: string[]; // for selects
}

export interface DailyStat {
  date: string; // YYYY-MM-DD
  formsFilled: number;
  timeSavedMinutes: number;
}

export interface AppState {
  personas: Persona[];
  activePersonaId: string | null;
  addPersona: (persona: Persona) => void;
  setActivePersona: (id: string) => void;
  updatePersona: (id: string, data: Partial<Persona>) => void;
  deletePersona: (id: string) => void;
  
  stats: {
    formsFilled: number;
    timeSavedMinutes: number;
  };
  dailyStats: DailyStat[];
  incrementStats: (timeSaved: number) => void;

  theme: 'light' | 'dark';
  toggleTheme: () => void;
}
