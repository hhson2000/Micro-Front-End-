import { createStore, useStore } from 'zustand';

export interface TaskSelectedEvent {
  key: string;
  name: string;
  status: string;
}

export interface SharedState {
  user: { id: number; name: string; role: string };
  theme: 'light' | 'dark';
  lastTask: TaskSelectedEvent | null;
  setTheme: (theme: 'light' | 'dark') => void;
  selectTask: (task: TaskSelectedEvent) => void;
}

type SharedStore = ReturnType<typeof createSharedStore>;

function createSharedStore() {
  return createStore<SharedState>((set) => ({
    user: { id: 1, name: 'John Doe', role: 'Admin' },
    theme: 'light',
    lastTask: null,
    setTheme: (theme) => set({ theme }),
    selectTask: (task) => set({ lastTask: task }),
  }));
}

// Single instance on window so all micro apps share the same store
declare global {
  interface Window { __MFE_STORE__?: SharedStore; }
}

export function getSharedStore(): SharedStore {
  if (!window.__MFE_STORE__) {
    window.__MFE_STORE__ = createSharedStore();
  }
  return window.__MFE_STORE__;
}

// Hook for React components
export function useSharedStore<T>(selector: (state: SharedState) => T): T {
  return useStore(getSharedStore(), selector);
}
