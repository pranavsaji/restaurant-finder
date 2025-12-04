// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}

// Restaurant Types
export interface Restaurant {
    id: string;
    name: string;
    cuisine: string[];
    priceRange: "$$" | "$$$" | "$$$$";
    rating: number;
    location: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
    image: string;
    description: string;
    tags: string[];
    phone?: string;
    website?: string;
    hours?: string;
    address?: string;
}

// Filter & Sort Types
export interface RestaurantFilters {
    cuisine?: string[];
    priceRange?: string[];
    rating?: number;
    location?: string;
    tags?: string[];
}

export type SortOption = "rating" | "price-low" | "price-high" | "distance" | "name";

export interface SearchParams {
    query?: string;
    filters?: RestaurantFilters;
    sort?: SortOption;
    page?: number;
    pageSize?: number;
}
