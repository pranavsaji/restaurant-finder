export interface Restaurant {
    id: string;
    name: string;
    cuisine: string[];
    priceRange: "$$" | "$$$" | "$$$$";
    rating: number;
    location: string;
    image: string;
    description: string;
    tags: string[];
}

export const restaurants: Restaurant[] = [
    {
        id: "1",
        name: "Azure Coastal Dining",
        cuisine: ["Seafood", "Mediterranean"],
        priceRange: "$$$$",
        rating: 4.9,
        location: "Downtown Harbor",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
        description: "Experience the finest catch of the day with a breathtaking ocean view. Our chef's tasting menu is a journey through the Mediterranean.",
        tags: ["romantic", "view", "fine dining", "wine"],
    },
    {
        id: "2",
        name: "The Velvet Oak",
        cuisine: ["Steakhouse", "American"],
        priceRange: "$$$",
        rating: 4.7,
        location: "Financial District",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=1000&auto=format&fit=crop",
        description: "A modern twist on the classic steakhouse. Aged cuts, craft cocktails, and an ambiance that whispers luxury.",
        tags: ["steak", "cocktails", "business", "dinner"],
    },
    {
        id: "3",
        name: "Sakura Zen",
        cuisine: ["Japanese", "Sushi"],
        priceRange: "$$$",
        rating: 4.8,
        location: "West End",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1000&auto=format&fit=crop",
        description: "Authentic Omakase experience in a serene, minimalist setting. Fresh fish flown in daily from Tokyo.",
        tags: ["sushi", "omakase", "quiet", "date night"],
    },
    {
        id: "4",
        name: "Spice & Silk",
        cuisine: ["Thai", "Fusion"],
        priceRange: "$$",
        rating: 4.5,
        location: "Arts District",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop",
        description: "Vibrant flavors meeting modern presentation. A perfect spot for a casual yet sophisticated lunch or dinner.",
        tags: ["spicy", "casual", "lunch", "vegan options"],
    },
    {
        id: "5",
        name: "La Dolce Vita",
        cuisine: ["Italian", "Pasta"],
        priceRange: "$$$",
        rating: 4.6,
        location: "Little Italy",
        image: "https://images.unsplash.com/photo-1551183053-bf91b1d511a3?q=80&w=1000&auto=format&fit=crop",
        description: "Handmade pasta and wood-fired pizzas in a rustic-chic atmosphere. Feels like a trip to Tuscany.",
        tags: ["pasta", "wine", "family", "cozy"],
    },
    {
        id: "6",
        name: "Green Earth Cafe",
        cuisine: ["Vegan", "Organic"],
        priceRange: "$$",
        rating: 4.8,
        location: "Eco Park",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
        description: "Plant-based perfection. Seasonal ingredients, cold-pressed juices, and guilt-free desserts.",
        tags: ["healthy", "vegan", "breakfast", "brunch"],
    },
];
