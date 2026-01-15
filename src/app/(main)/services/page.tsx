"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bath,
  ChefHat,
  Grid3X3,
  Waves,
  Droplets,
  Hammer,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Bath,
    title: "Bathroom Renovations",
    description:
      "Complete bathroom transformations from floor to ceiling. We handle everything from demolition to final touches, including waterproofing, tile installation, and fixture coordination.",
    features: [
      "Full demolition & prep",
      "Waterproofing systems",
      "Shower & tub surrounds",
      "Floor tile installation",
      "Heated floor options",
      "Custom niches & benches",
    ],
    href: "/services/bathroom",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: ChefHat,
    title: "Kitchen Tiling",
    description:
      "Stunning backsplashes and floor installations that become the heart of your home. From classic subway tiles to intricate mosaics, we bring your kitchen vision to life.",
    features: [
      "Backsplash installation",
      "Floor tile installation",
      "Island surrounds",
      "Pattern matching",
      "Grout color selection",
      "Sealing & protection",
    ],
    href: "/services/kitchen",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Grid3X3,
    title: "Floor Tiles",
    description:
      "Premium flooring solutions for any space. Whether it's marble, porcelain, or natural stone, we ensure perfect installation with impeccable leveling and spacing.",
    features: [
      "Large format tiles",
      "Natural stone",
      "Porcelain & ceramic",
      "Heated flooring",
      "Leveling systems",
      "Transitions & borders",
    ],
    href: "/services/floors",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Waves,
    title: "Pools & Outdoor",
    description:
      "Swimming pools, jacuzzis, saunas, and outdoor living spaces built to perfection. Specialized waterproofing and materials that withstand the elements.",
    features: [
      "Pool tile installation",
      "Jacuzzi & spa surrounds",
      "Sauna construction",
      "Patio & deck tiling",
      "Outdoor kitchens",
      "Water feature accents",
    ],
    href: "/services/outdoor",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Droplets,
    title: "Waterproofing",
    description:
      "Comprehensive waterproofing solutions that protect your investment. We use industry-leading systems to ensure lasting protection against moisture damage.",
    features: [
      "Shower pan systems",
      "Membrane installation",
      "Drain integration",
      "Vapor barriers",
      "Exterior waterproofing",
      "10-year warranty",
    ],
    href: "/services/waterproofing",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Hammer,
    title: "Demolition",
    description:
      "Safe, efficient removal of existing tile and surfaces. We handle debris disposal and surface preparation, getting your space ready for transformation.",
    features: [
      "Tile removal",
      "Subfloor assessment",
      "Debris disposal",
      "Surface preparation",
      "Dust containment",
      "Same-day cleanup",
    ],
    href: "/services/demolition",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
  },
];

export default function ServicesPage() {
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
            What We Do
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            From complete renovations to specialized tile work, we deliver
            excellence across every service we offer.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[4/3] rounded-lg overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="inline-flex p-3 rounded-lg bg-[#b8860b]/10 text-[#b8860b] mb-4">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-foreground">{service.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#b8860b]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white"
                    >
                      <Link
                        href={service.href}
                        className="flex items-center gap-2"
                      >
                        Learn More
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            Not Sure What You Need?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Book a free consultation and we&apos;ll help you determine the best
            approach for your project.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#b8860b] hover:bg-[#8b6914] text-white"
            >
              <Link href="/quote" className="flex items-center gap-2">
                Get Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <Link href="/booking">Book Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
