"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Star, MapPin, DollarSign, Clock, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { restaurants } from "@/lib/mockData";

export default function RestaurantPage() {
    const params = useParams();
    const router = useRouter();
    const restaurant = restaurants.find((r) => r.id === params.id);

    if (!restaurant) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
                    <Button onClick={() => router.push("/")}>Go Home</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20">
            <div className="relative h-[40vh] w-full">
                <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                    <div className="container mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-bold mb-2"
                        >
                            {restaurant.name}
                        </motion.h1>
                        <div className="flex items-center gap-4 text-lg">
                            <span className="flex items-center gap-1">
                                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                {restaurant.rating}
                            </span>
                            <span>•</span>
                            <span>{restaurant.priceRange}</span>
                            <span>•</span>
                            <span>{restaurant.cuisine.join(", ")}</span>
                        </div>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="absolute top-6 left-6 text-white hover:bg-white/20"
                >
                    <ArrowLeft className="w-6 h-6" />
                </Button>
            </div>

            <div className="container mx-auto p-6 -mt-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="glass-card">
                            <h2 className="text-2xl font-bold mb-4">About</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {restaurant.description}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {restaurant.tags.map((tag) => (
                                    <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </Card>

                        <Card className="glass-card">
                            <h2 className="text-2xl font-bold mb-4">Menu Highlights</h2>
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex justify-between items-center border-b border-border/50 pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <h3 className="font-bold">Signature Dish {i}</h3>
                                            <p className="text-sm text-muted-foreground">Delicious description of the dish.</p>
                                        </div>
                                        <span className="font-semibold">${15 + i * 5}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="glass-card">
                            <h2 className="text-xl font-bold mb-4">Info</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-primary mt-1" />
                                    <div>
                                        <p className="font-medium">Address</p>
                                        <p className="text-muted-foreground">{restaurant.location}, City, State</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Clock className="w-5 h-5 text-primary mt-1" />
                                    <div>
                                        <p className="font-medium">Hours</p>
                                        <p className="text-muted-foreground">Open today: 5:00 PM - 10:00 PM</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Phone className="w-5 h-5 text-primary mt-1" />
                                    <div>
                                        <p className="font-medium">Phone</p>
                                        <p className="text-muted-foreground">(555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Globe className="w-5 h-5 text-primary mt-1" />
                                    <div>
                                        <p className="font-medium">Website</p>
                                        <a href="#" className="text-primary hover:underline">Visit Website</a>
                                    </div>
                                </div>
                            </div>
                            <Button className="w-full mt-6" size="lg">
                                Reserve a Table
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
