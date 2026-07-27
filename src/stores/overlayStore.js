import { create } from 'zustand';

let uid = 0;
const nextId = () => `overlay-${++uid}`;

export const useOverlayStore = create((set, get) => ({
  modals: [],
  drawers: [],
  confirmState: null,

  requestConfirm: (options) =>
    new Promise((resolve) => {
      set({
        confirmState: {
          ...options,
          loading: false,
          resolve,
        },
      });
    }),

  resolveConfirm: (result) => {
    get().confirmState?.resolve?.(result);
    set({ confirmState: null });
  },

  setConfirmLoading: (loading) => {
    set((state) => (state.confirmState ? { confirmState: { ...state.confirmState, loading } } : state));
  },

  openModal: (key, props = {}) => {
    const id = nextId();
    set((state) => ({ modals: [...state.modals, { id, key, props }] }));
    return id;
  },
  closeModal: (id) => {
    set((state) => ({ modals: state.modals.filter((m) => m.id !== id) }));
  },
  updateModal: (id, patch) => {
    set((state) => ({
      modals: state.modals.map((m) => (m.id === id ? { ...m, props: { ...m.props, ...patch } } : m)),
    }));
  },

  openDrawer: (key, props = {}) => {
    const id = nextId();
    set((state) => ({ drawers: [...state.drawers, { id, key, props }] }));
    return id;
  },
  closeDrawer: (id) => {
    set((state) => ({ drawers: state.drawers.filter((d) => d.id !== id) }));
  },
  updateDrawer: (id, patch) => {
    set((state) => ({
      drawers: state.drawers.map((d) => (d.id === id ? { ...d, props: { ...d.props, ...patch } } : d)),
    }));
  },

  closeAll: () => set({ modals: [], drawers: [] }),

  closeTopMost: () => {
    const { modals, drawers } = get();
    if (modals.length === 0 && drawers.length === 0) return;
    // Close whichever overlay was opened last across both stacks.
    const lastModal = modals[modals.length - 1];
    const lastDrawer = drawers[drawers.length - 1];
    if (lastDrawer && (!lastModal || Number(lastDrawer.id.split('-')[1]) > Number(lastModal.id.split('-')[1]))) {
      get().closeDrawer(lastDrawer.id);
    } else if (lastModal) {
      get().closeModal(lastModal.id);
    }
  },
}));
