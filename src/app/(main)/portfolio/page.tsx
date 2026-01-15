"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { id: "all", name: "All Projects" },
  { id: "bathroom", name: "Bathrooms" },
  { id: "kitchen", name: "Kitchens" },
  { id: "floor", name: "Floors" },
  { id: "outdoor", name: "Outdoor" },
];

const projects = [
  {
    id: 1,
    title: "West Vancouver Estate",
    category: "bathroom",
    location: "West Vancouver",
    description:
      "Complete master bathroom transformation with Italian marble and custom shower design.",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop",
    slug: "west-vancouver-estate",
  },
  {
    id: 2,
    title: "Kitsilano Modern Home",
    category: "kitchen",
    location: "Kitsilano",
    description:
      "Stunning herringbone backsplash with custom floor tiling throughout.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
    slug: "kitsilano-modern",
  },
  {
    id: 3,
    title: "North Van Pool House",
    category: "outdoor",
    location: "North Vancouver",
    description:
      "Luxury pool and jacuzzi with mosaic tile accents and outdoor living space.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    slug: "north-van-pool",
  },
  {
    id: 4,
    title: "Point Grey Residence",
    category: "floor",
    location: "Point Grey",
    description:
      "Large format porcelain tiles throughout main floor with heated flooring system.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    slug: "point-grey-residence",
  },
  {
    id: 5,
    title: "Shaughnessy Manor",
    category: "bathroom",
    location: "Shaughnessy",
    description:
      "His and hers ensuite with natural stone and custom steam shower.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    slug: "shaughnessy-manor",
  },
  {
    id: 6,
    title: "Coal Harbour Penthouse",
    category: "kitchen",
    location: "Coal Harbour",
    description:
      "Minimalist kitchen design with floor-to-ceiling backsplash and waterfall island.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    slug: "coal-harbour-penthouse",
  },
  {
    id: 7,
    title: "Lions Bay Retreat",
    category: "outdoor",
    location: "Lions Bay",
    description:
      "Sauna and outdoor shower area with natural stone and cedar accents.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
    slug: "lions-bay-retreat",
  },
  {
    id: 8,
    title: "Yaletown Loft",
    category: "floor",
    location: "Yaletown",
    description:
      "Industrial-style concrete-look tiles with exposed aggregate finish.",
    image:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=800&auto=format&fit=crop",
    slug: "yaletown-loft",
  },
  {
    id: 9,
    title: "UBC Endowment Lands",
    category: "bathroom",
    location: "UBC",
    description:
      "Spa-inspired guest bathroom with pebble floor and rainfall shower.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop",
    slug: "ubc-endowment",
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2574&auto=format&fit=crop')`,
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
            Our Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            Explore our collection of completed projects showcasing our
            craftsmanship across Vancouver&apos;s finest homes.
          </motion.p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-[#b8860b] text-white"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${project.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <span className="text-[#d4af37] text-sm font-medium tracking-wide">
                          {project.location}
                        </span>
                        <h3 className="mt-2 text-white text-xl font-serif group-hover:text-[#d4af37] transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-white/70 text-sm line-clamp-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          {project.description}
                        </p>
                      </div>

                      {/* Hover Arrow */}
                      <div className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="h-5 w-5 text-white" />
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium capitalize">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="luxury-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-white font-serif"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Let&apos;s create something beautiful for your home.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#b8860b] hover:bg-[#8b6914] text-white font-medium rounded-lg transition-colors"
            >
              Get Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
