import { create } from 'zustand';

export const useFilterStore = create((set, get) => ({
  // Filter state
  filters: {
    type: [],          // ["1BHK","2BHK","Studio","PG"]
    priceMin: 0,
    priceMax: 50000,
    furnishing: [],
    amenities: [],
    locality: [],
    availableOnly: false,
  },
  sort: 'relevance',   // 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'area'
  savedIds: new Set(),
  compareIds: [],      // max 2
  activeView: 'list',  // 'list' | 'map'
  activePage: 'home',  // 'home' | 'listing' | 'neighbourhood' | 'saved'
  activeListingId: null,
  activeLocalityId: null,

  setFilter: (key, value) => set(state => ({
    filters: { ...state.filters, [key]: value }
  })),
  toggleArrayFilter: (key, value) => set(state => {
    const arr = state.filters[key];
    return {
      filters: {
        ...state.filters,
        [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value]
      }
    };
  }),
  setSort: (sort) => set({ sort }),
  resetFilters: () => set(state => ({
    filters: { ...state.filters, type: [], furnishing: [], amenities: [], locality: [], availableOnly: false, priceMin: 0, priceMax: 50000 }
  })),

  toggleSave: (id) => set(state => {
    const next = new Set(state.savedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    return { savedIds: next };
  }),

  toggleCompare: (id) => set(state => {
    if (state.compareIds.includes(id)) {
      return { compareIds: state.compareIds.filter(x => x !== id) };
    }
    if (state.compareIds.length >= 2) {
      return { compareIds: [state.compareIds[1], id] };
    }
    return { compareIds: [...state.compareIds, id] };
  }),
  clearCompare: () => set({ compareIds: [] }),

  setView: (view) => set({ activeView: view }),
  navigate: (page, extra = {}) => set({ activePage: page, ...extra }),
}));
