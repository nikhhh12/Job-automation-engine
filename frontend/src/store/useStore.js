import { create } from "zustand";

export const useStore = create((set) => ({
  loading: false,
  matches: [],
  extractedText: "",

  setLoading: (loading) => set({ loading }),
  setMatches: (matches) => set({ matches }),
  setExtractedText: (text) => set({ extractedText: text })
}));
