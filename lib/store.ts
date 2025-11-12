import { create } from "zustand";

type UiState = {
  placeholder: string;
  setPlaceholder: (s: string) => void;
};

export const useUi = create<UiState>((set) => ({
  placeholder: "Type here…",
  setPlaceholder: (s) => set({ placeholder: s }),
}));
