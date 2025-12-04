import { Restaurant, restaurants } from "./mockData";

export function searchRestaurants(query: string): Restaurant[] {
    if (!query) return restaurants;

    const lowerQuery = query.toLowerCase();

    // Simple "AI" logic: keyword matching with weights
    return restaurants.filter((restaurant) => {
        const nameMatch = restaurant.name.toLowerCase().includes(lowerQuery);
        const cuisineMatch = restaurant.cuisine.some((c) => c.toLowerCase().includes(lowerQuery));
        const locationMatch = restaurant.location.toLowerCase().includes(lowerQuery);
        const tagsMatch = restaurant.tags.some((t) => t.toLowerCase().includes(lowerQuery));
        const descriptionMatch = restaurant.description.toLowerCase().includes(lowerQuery);

        // Budget logic (e.g., "cheap", "expensive", "$$")
        const budgetMatch =
            (lowerQuery.includes("cheap") && restaurant.priceRange === "$$") ||
            (lowerQuery.includes("expensive") && restaurant.priceRange === "$$$$") ||
            (lowerQuery.includes("moderate") && restaurant.priceRange === "$$$") ||
            restaurant.priceRange.includes(lowerQuery); // Matches "$$" directly

        return nameMatch || cuisineMatch || locationMatch || tagsMatch || descriptionMatch || budgetMatch;
    });
}
