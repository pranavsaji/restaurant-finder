import { create } from "zustand";
import { Restaurant, RestaurantFilters, SortOption } from "../api/types";

interface RestaurantState {
    restaurants: Restaurant[];
    filteredRestaurants: Restaurant[];
    selectedRestaurant: Restaurant | null;
    filters: RestaurantFilters;
    sortBy: SortOption;
    isLoading: boolean;
    error: string | null;

    // Actions
    setRestaurants: (restaurants: Restaurant[]) => void;
    setSelectedRestaurant: (restaurant: Restaurant | null) => void;
    setFilters: (filters: RestaurantFilters) => void;
    setSortBy: (sortBy: SortOption) => void;
    setLoading: (isLoading: boolean) => void;
    setError: (error: string | null) => void;
    applyFiltersAndSort: () => void;
}

export const useRestaurantStore = create<RestaurantState>((set, get) => ({
    restaurants: [],
    filteredRestaurants: [],
    selectedRestaurant: null,
    filters: {},
    sortBy: "rating",
    isLoading: false,
    error: null,

    setRestaurants: (restaurants) => {
        set({ restaurants });
        get().applyFiltersAndSort();
    },

    setSelectedRestaurant: (restaurant) => set({ selectedRestaurant: restaurant }),

    setFilters: (filters) => {
        set({ filters });
        get().applyFiltersAndSort();
    },

    setSortBy: (sortBy) => {
        set({ sortBy });
        get().applyFiltersAndSort();
    },

    setLoading: (isLoading) => set({ isLoading }),

    setError: (error) => set({ error }),

    applyFiltersAndSort: () => {
        const { restaurants, filters, sortBy } = get();
        let filtered = [...restaurants];

        // Apply filters
        if (filters.cuisine && filters.cuisine.length > 0) {
            filtered = filtered.filter((r) =>
                r.cuisine.some((c) => filters.cuisine!.includes(c))
            );
        }

        if (filters.priceRange && filters.priceRange.length > 0) {
            filtered = filtered.filter((r) => filters.priceRange!.includes(r.priceRange));
        }

        if (filters.rating) {
            filtered = filtered.filter((r) => r.rating >= filters.rating!);
        }

        if (filters.tags && filters.tags.length > 0) {
            filtered = filtered.filter((r) =>
                r.tags.some((t) => filters.tags!.includes(t))
            );
        }

        // Apply sorting
        switch (sortBy) {
            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case "price-low":
                filtered.sort((a, b) => a.priceRange.length - b.priceRange.length);
                break;
            case "price-high":
                filtered.sort((a, b) => b.priceRange.length - a.priceRange.length);
                break;
            case "name":
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        set({ filteredRestaurants: filtered });
    },
}));
