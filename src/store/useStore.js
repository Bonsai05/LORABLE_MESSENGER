import { create } from 'zustand';

export const useStore = create((set) => ({
  // Initialize as empty arrays to prevent "is not a function" errors
  messages: [], 
  discoveredNodes: [],
  isScanning: false,
  isConnected: false,

  // Actions
  setScanning: (bool) => set({ isScanning: bool }),
  
  setConnected: (bool) => set({ isConnected: bool }),

  addDiscoveredNode: (node) => set((state) => {
    // Check if node already exists to keep the list clean
    const exists = state.discoveredNodes.some(n => n.id === node.id);
    if (exists) return state;
    return { discoveredNodes: [...state.discoveredNodes, node] };
  }),

  clearDiscoveredNodes: () => set({ discoveredNodes: [] }),

  addMessage: (msg) => set((state) => ({
    // Use the functional update to ensure we don't lose previous messages
    messages: [...(state.messages || []), msg]
  })),
}));