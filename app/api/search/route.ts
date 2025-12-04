import { NextRequest, NextResponse } from "next/server";
import { restaurantService } from "@/lib/services/restaurantService";
import { ApiResponse, Restaurant } from "@/lib/api/types";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const query = searchParams.get("q") || "";
        const sort = searchParams.get("sort") as any;

        // Get filters
        const cuisine = searchParams.get("cuisine")?.split(",").filter(Boolean);
        const priceRange = searchParams.get("priceRange")?.split(",").filter(Boolean);
        const rating = searchParams.get("rating") ? parseFloat(searchParams.get("rating")!) : undefined;
        const tags = searchParams.get("tags")?.split(",").filter(Boolean);

        // Search
        let results = await restaurantService.searchRestaurants(query, {
            cuisine,
            priceRange,
            rating,
            tags,
        });

        // Sort
        if (sort) {
            results = await restaurantService.sortRestaurants(results, sort);
        }

        const response: ApiResponse<Restaurant[]> = {
            success: true,
            data: results,
        };

        return NextResponse.json(response);
    } catch (error) {
        const response: ApiResponse<null> = {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
        return NextResponse.json(response, { status: 500 });
    }
}
