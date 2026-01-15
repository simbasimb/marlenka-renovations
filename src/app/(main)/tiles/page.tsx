"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, ArrowUpRight, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", name: "All Tiles" },
  { id: "porcelain", name: "Porcelain" },
  { id: "ceramic", name: "Ceramic" },
  { id: "marble", name: "Marble" },
  { id: "natural-stone", name: "Natural Stone" },
  { id: "mosaic", name: "Mosaic" },
];

const roomTypes = [
  { id: "all", name: "All Rooms" },
  { id: "bathroom", name: "Bathroom" },
  { id: "kitchen", name: "Kitchen" },
  { id: "floor", name: "Living Areas" },
  { id: "outdoor", name: "Outdoor" },
];

const tiles = [
  {
    id: 1,
    name: "Calacatta Gold Marble",
    category: "marble",
    roomType: ["bathroom", "kitchen"],
    price: 45,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    description: "Premium Italian marble with distinctive gold veining",
    inStock: true,
  },
  {
    id: 2,
    name: "Matte White Subway",
    category: "ceramic",
    roomType: ["bathroom", "kitchen"],
    price: 8,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
    description: "Classic 3x6 subway tiles with matte finish",
    inStock: true,
  },
  {
    id: 3,
    name: "Grey Terrazzo",
    category: "porcelain",
    roomType: ["floor", "bathroom"],
    price: 18,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    description: "Modern terrazzo-look porcelain in neutral grey",
    inStock: true,
  },
  {
    id: 4,
    name: "Slate Pool Tile",
    category: "natural-stone",
    roomType: ["outdoor"],
    price: 25,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    description: "Natural slate perfect for pools and outdoor areas",
    inStock: true,
  },
  {
    id: 5,
    name: "Hexagon Mosaic",
    category: "mosaic",
    roomType: ["bathroom", "kitchen"],
    price: 28,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop",
    description: "Elegant hexagon pattern in mixed neutral tones",
    inStock: true,
  },
  {
    id: 6,
    name: "Large Format Concrete",
    category: "porcelain",
    roomType: ["floor"],
    price: 15,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    description: "24x48 concrete-look porcelain for modern spaces",
    inStock: true,
  },
  {
    id: 7,
    name: "Carrara Marble",
    category: "marble",
    roomType: ["bathroom", "kitchen"],
    price: 35,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=800&auto=format&fit=crop",
    description: "Classic Italian Carrara with grey veining",
    inStock: false,
  },
  {
    id: 8,
    name: "Herringbone Wood-Look",
    category: "porcelain",
    roomType: ["floor", "kitchen"],
    price: 22,
    unit: "sq ft",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
    description: "Wood-look porcelain in herringbone pattern",
    inStock: true,
  },
];

export default function TileCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeRoom, setActiveRoom] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredTiles = tiles.filter((tile) => {
    const matchesSearch = tile.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "all" || tile.category === activeCategory;
    const matchesRoom =
      activeRoom === "all" || tile.roomType.includes(activeRoom);
    return matchesSearch && matchesCategory && matchesRoom;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2574&auto=format&fit=crop')`,
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 luxury-container">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#d4af37] text-sm font-medium tracking-[0.2em] uppercase"
          >
            Premium Selection
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Tile Catalog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            Browse our curated selection of premium tiles from top suppliers.
            Prices include installation guidance.
          </motion.p>
        </div>
      </section>

      {/* Catalog */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tiles..."
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Mobile Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden mb-8 overflow-hidden"
              >
                <div className="p-4 bg-secondary/30 rounded-lg space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Category</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                            activeCategory === cat.id
                              ? "bg-[#b8860b] text-white"
                              : "bg-secondary text-muted-foreground"
                          )}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Room Type</p>
                    <div className="flex flex-wrap gap-2">
                      {roomTypes.map((room) => (
                        <button
                          key={room.id}
                          onClick={() => setActiveRoom(room.id)}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                            activeRoom === room.id
                              ? "bg-[#b8860b] text-white"
                              : "bg-secondary text-muted-foreground"
                          )}
                        >
                          {room.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <div className="hidden md:block w-64 shrink-0">
              <div className="sticky top-32 space-y-8">
                <div>
                  <h3 className="font-medium text-foreground mb-4">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={cn(
                          "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                          activeCategory === cat.id
                            ? "bg-[#b8860b]/10 text-[#b8860b] font-medium"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        )}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-foreground mb-4">Room Type</h3>
                  <div className="space-y-2">
                    {roomTypes.map((room) => (
                      <button
                        key={room.id}
                        onClick={() => setActiveRoom(room.id)}
                        className={cn(
                          "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                          activeRoom === room.id
                            ? "bg-[#b8860b]/10 text-[#b8860b] font-medium"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        )}
                      >
                        {room.name}
                      </button>
                    ))}
                  </div>
                </div>

                {(activeCategory !== "all" || activeRoom !== "all") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveCategory("all");
                      setActiveRoom("all");
                    }}
                    className="w-full gap-2"
                  >
                    <X className="h-4 w-4" />
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>

            {/* Tiles Grid */}
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-6">
                Showing {filteredTiles.length} tiles
              </p>

              <motion.div
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredTiles.map((tile) => (
                    <motion.div
                      key={tile.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="group"
                    >
                      <div className="bg-card rounded-lg border border-border overflow-hidden hover:border-[#b8860b]/30 transition-colors">
                        <div className="relative aspect-square overflow-hidden">
                          <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${tile.image})` }}
                          />
                          {!tile.inStock && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <span className="px-4 py-2 bg-white/90 text-foreground text-sm font-medium rounded">
                                Out of Stock
                              </span>
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-medium capitalize">
                              {tile.category.replace("-", " ")}
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-medium text-foreground group-hover:text-[#b8860b] transition-colors">
                            {tile.name}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                            {tile.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between">
                            <p className="text-lg font-semibold text-[#b8860b]">
                              ${tile.price}
                              <span className="text-sm font-normal text-muted-foreground">
                                /{tile.unit}
                              </span>
                            </p>
                            <Link
                              href="/quote"
                              className="text-sm text-muted-foreground hover:text-[#b8860b] transition-colors flex items-center gap-1"
                            >
                              Get Quote
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredTiles.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">
                    No tiles found matching your criteria.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                      setActiveRoom("all");
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="luxury-container text-center">
          <h2 className="text-foreground font-serif">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            We work with premium suppliers and can source specific tiles for
            your project. Contact us to discuss your requirements.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-[#b8860b] hover:bg-[#8b6914] text-white"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/quote">Request Custom Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
