import { NextRequest, NextResponse } from "next/server";
import { restaurantService } from "@/lib/services/restaurantService";
import { ApiResponse, PaginatedResponse, Restaurant } from "@/lib/api/types";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const page = parseInt(searchParams.get("page") || "1");
        const pageSize = parseInt(searchParams.get("pageSize") || "12");
        const sort = searchParams.get("sort") as any;

        // Get filters
        const cuisine = searchParams.get("cuisine")?.split(",").filter(Boolean);
        const priceRange = searchParams.get("priceRange")?.split(",").filter(Boolean);
        const rating = searchParams.get("rating") ? parseFloat(searchParams.get("rating")!) : undefined;
        const tags = searchParams.get("tags")?.split(",").filter(Boolean);

        // Get all restaurants
        let restaurants = await restaurantService.getAllRestaurants();

        // Apply filters
        if (cuisine || priceRange || rating || tags) {
            restaurants = await restaurantService.searchRestaurants("", {
                cuisine,
                priceRange,
                rating,
                tags,
            });
        }

        // Apply sorting
        if (sort) {
            restaurants = await restaurantService.sortRestaurants(restaurants, sort);
        }

        // Pagination
        const total = restaurants.length;
        const totalPages = Math.ceil(total / pageSize);
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginatedData = restaurants.slice(start, end);

        const response: ApiResponse<PaginatedResponse<Restaurant>> = {
            success: true,
            data: {
                data: paginatedData,
                pagination: {
                    page,
                    pageSize,
                    total,
                    totalPages,
                },
            },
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
