"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Award, Users, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Clock, value: "15+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "100%", label: "Satisfaction Rate" },
  { icon: Shield, value: "1 Year", label: "Warranty" },
];

const values = [
  {
    title: "Precision",
    description:
      "Every cut, every placement, every grout line is executed with meticulous attention to detail.",
  },
  {
    title: "Quality",
    description:
      "We use only premium materials and proven techniques that stand the test of time.",
  },
  {
    title: "Integrity",
    description:
      "Transparent pricing, honest timelines, and clear communication throughout every project.",
  },
  {
    title: "Excellence",
    description:
      "We don't just meet expectations—we exceed them. Every single time.",
  },
];

export default function AboutPage() {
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
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Crafting Excellence
            <br />
            <span className="text-[#d4af37]">Since 2009</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            From humble beginnings to Vancouver&apos;s most trusted tile
            specialists, our journey has been defined by an unwavering
            commitment to quality.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop')`,
                  }}
                />
              </div>
              {/* Accent Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#b8860b]/10 rounded-lg -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-[#b8860b]/30 rounded-lg -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-foreground">Meet Martin</h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                With over 15 years of experience in tile installation and
                renovation, Martin founded Marlenka Renovations with a simple
                mission: to bring European craftsmanship standards to
                Vancouver&apos;s finest homes.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Having trained under master craftsmen and worked on projects
                ranging from intimate bathrooms to grand outdoor spaces, Martin
                brings a unique blend of technical expertise and artistic vision
                to every project.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Today, our team shares Martin&apos;s passion for perfection.
                We&apos;re not just tile installers—we&apos;re artisans who take
                pride in transforming spaces and exceeding expectations.
              </p>

              <div className="mt-8">
                <Button
                  asChild
                  className="bg-[#b8860b] hover:bg-[#8b6914] text-white"
                >
                  <Link href="/quote" className="flex items-center gap-2">
                    Start Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="luxury-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-3 rounded-full bg-[#b8860b]/20 text-[#d4af37] mb-4">
                  <stat.icon className="h-6 w-6" />
                </div>
                <p className="text-3xl md:text-4xl font-serif text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="luxury-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[#b8860b] text-sm font-medium tracking-[0.2em] uppercase"
            >
              What Drives Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 text-foreground"
            >
              Our Core Values
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-lg border border-border hover:border-[#b8860b]/30 transition-colors"
              >
                <div className="w-12 h-1 bg-[#b8860b] mb-6" />
                <h3 className="text-xl font-serif text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#b8860b]">
        <div className="luxury-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-white font-serif"
          >
            Ready to Transform Your Space?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-white/90 text-lg max-w-2xl mx-auto"
          >
            Let&apos;s discuss your vision and create something beautiful
            together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white text-[#b8860b] hover:bg-white/90 hover:text-[#8b6914] border-white"
            >
              <Link href="/quote" className="flex items-center gap-2">
                Get Your Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
