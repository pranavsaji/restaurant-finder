"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/3d/Scene"), { ssr: false });

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const categories = [
    { name: "Sushi", icon: "🍱" },
    { name: "Italian", icon: "🍝" },
    { name: "Mexican", icon: "🌮" },
    { name: "Burgers", icon: "🍔" },
    { name: "Pizza", icon: "🍕" },
    { name: "Asian", icon: "🥢" },
  ];

  return (
    <main className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      <Scene />

      <div className="container mx-auto px-6 py-16 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-5xl w-full z-10"
        >
          {/* Hero Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-12"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter leading-none text-slate-900">
              Find Your <span className="text-gradient inline-block">Perfect</span> Meal
            </h1>
            <div className="flex items-center justify-center gap-3 text-lg md:text-xl text-amber-900 font-semibold">
              <TrendingUp className="w-6 h-6 text-amber-600" />
              <p>Discover top-rated restaurants tailored to your cravings</p>
            </div>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-16"
          >
            <Card className="p-8 glass-card shadow-2xl">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search for cuisine, restaurant, or location..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    icon={<Search className="w-6 h-6 text-amber-600" />}
                    className="h-16 text-lg bg-white/80 border-2 border-amber-200 shadow-inner focus:ring-4 focus:ring-amber-400/30 focus:border-amber-500"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="md:w-auto w-full h-16 text-lg px-12 shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105"
                >
                  Search Now
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-8"
          >
            <p className="text-sm text-amber-900 font-bold uppercase tracking-wider">Popular Categories</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, i) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => router.push(`/search?q=${category.name}`)}
                    className="w-full h-24 flex flex-col items-center justify-center gap-2 bg-white/70 hover:bg-white backdrop-blur-md border-2 border-amber-300 text-amber-900 font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <span className="text-3xl">{category.icon}</span>
                    <span className="text-sm">{category.name}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
