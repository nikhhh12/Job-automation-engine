import { create } from 'zustand';

interface UserProfile {
  name: string;
  email: string;
  skills: string[];
  experience: string;
  linkedin: string;
  github: string;
}

interface AppState {
  profile: UserProfile | null;
  settings: {
    autoApply: boolean;
  };
  setProfile: (profile: UserProfile) => void;
  updateSettings: (settings: Partial<AppState['settings']>) => void;
}

export const useStore = create<AppState>((set) => ({
  profile: {
    name: "Alex Developer",
    email: "alex@example.com",
    skills: ["React", "TypeScript", "Node.js", "Python", "Docker"],
    experience: "5 years building full-stack applications.",
    linkedin: "https://linkedin.com/in/alex",
    github: "https://github.com/alex"
  },
  settings: {
    autoApply: false,
  },
  setProfile: (profile) => set({ profile }),
  updateSettings: (newSettings) => set((state) => ({ 
    settings: { ...state.settings, ...newSettings } 
  })),
}));
