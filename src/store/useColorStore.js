import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useColorStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      selected: [], // Cho phối màu (max 5)

      toggleFavorite: (color) =>
        set((state) => {
          const exists = state.favorites.some((c) => c.id === color.id);
          return {
            favorites: exists
              ? state.favorites.filter((c) => c.id !== color.id)
              : [...state.favorites, color],
          };
        }),

      isFavorite: (colorId) => get().favorites.some((c) => c.id === colorId),

      addSelected: (color) =>
        set((state) =>
          state.selected.length >= 5
            ? state
            : { selected: [...state.selected, color] }
        ),

      removeSelected: (colorId) =>
        set((state) => ({
          selected: state.selected.filter((c) => c.id !== colorId),
        })),

      clearSelected: () => set({ selected: [] }),
    }),
    { name: "paint-colors" }
  )
);