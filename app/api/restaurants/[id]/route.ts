import { NextRequest, NextResponse } from "next/server";
import { restaurantService } from "@/lib/services/restaurantService";
import { ApiResponse, Restaurant } from "@/lib/api/types";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const restaurant = await restaurantService.getRestaurantById(id);

        if (!restaurant) {
            const response: ApiResponse<null> = {
                success: false,
                error: "Restaurant not found",
            };
            return NextResponse.json(response, { status: 404 });
        }

        const response: ApiResponse<Restaurant> = {
            success: true,
            data: restaurant,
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
