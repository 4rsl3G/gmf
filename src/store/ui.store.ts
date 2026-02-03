import { create } from "zustand";

type UiState = {
  busy: boolean;
  setBusy: (v: boolean) => void;
};

export const useUI = create<UiState>((set) => ({
  busy: false,
  setBusy: (v) => set({ busy: v }),
}));