import { create } from 'zustand';

interface AlertStore {
  alert: { message: string } | undefined;
  setAlert: (alert: AlertStore['alert']) => void;
  clearAlert: () => void;
}

export const useAlertStore = create<AlertStore>()(set => ({
  alert: undefined,
  setAlert: alert => set({ alert }),
  clearAlert: () => set({ alert: undefined }),
}));
