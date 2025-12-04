import { Restaurant, RestaurantFilters, SortOption } from "../api/types";
import { restaurants as mockData } from "../mockData";

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export class RestaurantService {
    private static instance: RestaurantService;

    private constructor() { }

    static getInstance(): RestaurantService {
        if (!RestaurantService.instance) {
            RestaurantService.instance = new RestaurantService();
        }
        return RestaurantService.instance;
    }

    // Get from cache or execute function
    private async getOrCache<T>(key: string, fn: () => Promise<T>): Promise<T> {
        const cached = cache.get(key);
        if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
            return cached.data as T;
        }

        const data = await fn();
        cache.set(key, { data, timestamp: Date.now() });
        return data;
    }

    async getAllRestaurants(): Promise<Restaurant[]> {
        return this.getOrCache("all-restaurants", async () => {
            // In production, this would fetch from a database
            return mockData;
        });
    }

    async getRestaurantById(id: string): Promise<Restaurant | null> {
        return this.getOrCache(`restaurant-${id}`, async () => {
            const restaurants = await this.getAllRestaurants();
            return restaurants.find((r) => r.id === id) || null;
        });
    }

    async searchRestaurants(
        query: string,
        filters?: RestaurantFilters
    ): Promise<Restaurant[]> {
        const restaurants = await this.getAllRestaurants();

        let results = restaurants;

        // Text search
        if (query) {
            const lowerQuery = query.toLowerCase();
            results = results.filter((r) => {
                const nameMatch = r.name.toLowerCase().includes(lowerQuery);
                const cuisineMatch = r.cuisine.some((c) => c.toLowerCase().includes(lowerQuery));
                const tagsMatch = r.tags.some((t) => t.toLowerCase().includes(lowerQuery));
                const descMatch = r.description.toLowerCase().includes(lowerQuery);
                return nameMatch || cuisineMatch || tagsMatch || descMatch;
            });
        }

        // Apply filters
        if (filters) {
            if (filters.cuisine && filters.cuisine.length > 0) {
                results = results.filter((r) =>
                    r.cuisine.some((c) => filters.cuisine!.includes(c))
                );
            }

            if (filters.priceRange && filters.priceRange.length > 0) {
                results = results.filter((r) => filters.priceRange!.includes(r.priceRange));
            }

            if (filters.rating) {
                results = results.filter((r) => r.rating >= filters.rating!);
            }

            if (filters.tags && filters.tags.length > 0) {
                results = results.filter((r) =>
                    r.tags.some((t) => filters.tags!.includes(t))
                );
            }
        }

        return results;
    }

    async sortRestaurants(
        restaurants: Restaurant[],
        sortBy: SortOption
    ): Promise<Restaurant[]> {
        const sorted = [...restaurants];

        switch (sortBy) {
            case "rating":
                return sorted.sort((a, b) => b.rating - a.rating);
            case "price-low":
                return sorted.sort((a, b) => a.priceRange.length - b.priceRange.length);
            case "price-high":
                return sorted.sort((a, b) => b.priceRange.length - a.priceRange.length);
            case "name":
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    }

    clearCache(): void {
        cache.clear();
    }
}

export const restaurantService = RestaurantService.getInstance();
