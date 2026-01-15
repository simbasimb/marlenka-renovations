"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Bath, ChefHat, Grid3X3, Waves } from "lucide-react";

const services = [
  {
    icon: Bath,
    title: "Bathroom Renovations",
    description:
      "Complete bathroom transformations featuring premium tile, waterproofing, and meticulous craftsmanship.",
    href: "/services/bathroom",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: ChefHat,
    title: "Kitchen Tiling",
    description:
      "Stunning backsplashes and floor installations that become the heart of your home.",
    href: "/services/kitchen",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Grid3X3,
    title: "Floor Tiles",
    description:
      "Premium flooring solutions in marble, porcelain, and natural stone for any space.",
    href: "/services/floors",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Waves,
    title: "Pools & Outdoor",
    description:
      "Swimming pools, jacuzzis, saunas, and outdoor living spaces built to perfection.",
    href: "/services/outdoor",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
  },
];

export function ServicesOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#b8860b] text-sm font-medium tracking-[0.2em] uppercase"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-foreground"
          >
            Crafting Excellence in
            <br />
            <span className="text-[#b8860b]">Every Tile</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted-foreground text-lg"
          >
            From complete bathroom renovations to stunning outdoor spaces, we
            bring precision and artistry to every project.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group block relative overflow-hidden rounded-lg bg-card border border-border hover:border-[#b8860b]/30 transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row">
                  {/* Image */}
                  <div className="relative w-full lg:w-2/5 h-48 lg:h-auto overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-lg bg-[#b8860b]/10 text-[#b8860b]">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                    </div>

                    <h3 className="mt-4 text-xl font-serif text-foreground group-hover:text-[#b8860b] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#b8860b] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn More
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-foreground hover:text-[#b8860b] font-medium transition-colors"
          >
            View All Services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
