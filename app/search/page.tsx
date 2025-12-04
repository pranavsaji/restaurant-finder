"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Star, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { searchRestaurants } from "@/lib/searchLogic";
import { Restaurant } from "@/lib/mockData";
import Image from "next/image";

import { Suspense } from "react";

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialQuery = searchParams.get("q") || "";
    const [query, setQuery] = useState(initialQuery);
    const [results, setResults] = useState<Restaurant[]>([]);

    useEffect(() => {
        setResults(searchRestaurants(query));
    }, [query]);

    return (
        <div className="min-h-screen p-8 pb-24 bg-gradient-to-b from-amber-50/50 to-transparent">
            <div className="container mx-auto max-w-7xl">
                <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <Button
                            variant="secondary"
                            onClick={() => router.push("/")}
                            className="p-3 bg-white/90 hover:bg-white shadow-xl border-2 border-amber-200"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </Button>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900">Results for "{query}"</h1>
                            <p className="text-base text-amber-800 mt-2 font-semibold">{results.length} restaurants found</p>
                        </div>
                    </div>
                    <div className="w-full md:w-96">
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Refine search..."
                            className="bg-white/95 border-2 border-amber-200 shadow-xl h-14"
                            icon={<Search className="w-5 h-5 text-amber-600" />}
                        />
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {results.map((restaurant, index) => (
                        <motion.div
                            key={restaurant.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden p-0 border-2 border-amber-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white/90 backdrop-blur-md">
                                <div className="relative h-64 w-full overflow-hidden">
                                    <Image
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        fill
                                        className="object-cover transition-transform duration-500 hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/98 backdrop-blur-md px-3 py-2 rounded-full flex items-center gap-2 text-sm font-bold shadow-lg z-10 border-2 border-amber-200">
                                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                        <span className="text-slate-900">{restaurant.rating}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow bg-white">
                                    <div className="flex justify-between items-start mb-3">
                                        <h2 className="text-2xl font-black text-slate-900 leading-tight">{restaurant.name}</h2>
                                        <span className="text-base font-bold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-full border-2 border-amber-300 whitespace-nowrap ml-2">
                                            {restaurant.priceRange}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-600 text-sm mb-4">
                                        <MapPin className="w-4 h-4 text-amber-600" />
                                        <span className="font-medium">{restaurant.location}</span>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-5 line-clamp-2 leading-relaxed flex-grow">
                                        {restaurant.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {restaurant.cuisine.map((c) => (
                                            <span key={c} className="text-xs bg-amber-50 text-amber-800 px-3 py-1.5 rounded-full font-semibold border border-amber-300">
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                    <Button
                                        className="w-full h-12 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                        variant="primary"
                                        onClick={() => router.push(`/restaurant/${restaurant.id}`)}
                                    >
                                        View Details
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {results.length === 0 && (
                    <div className="text-center py-32">
                        <div className="inline-block p-6 bg-white/80 backdrop-blur-md rounded-3xl border-2 border-amber-200 shadow-xl">
                            <h2 className="text-3xl font-black text-slate-900 mb-3">No restaurants found</h2>
                            <p className="text-slate-600 text-lg">Try searching for something else like "Sushi" or "Italian"</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <SearchContent />
        </Suspense>
    );
}
