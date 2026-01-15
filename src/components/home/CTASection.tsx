"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2574&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 luxury-container">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#d4af37] text-sm font-medium tracking-[0.2em] uppercase"
          >
            Start Your Project
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-white font-serif"
          >
            Ready to Transform
            <br />
            <span className="text-[#d4af37]">Your Space?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg leading-relaxed"
          >
            Get a free, no-obligation estimate for your tile project. We&apos;ll
            visit your home, understand your vision, and provide a detailed quote
            within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#b8860b] hover:bg-[#8b6914] text-white px-8 py-6 text-base font-medium tracking-wide group"
            >
              <Link href="/quote" className="flex items-center gap-2">
                Get Free Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 hover:text-white px-8 py-6 text-base font-medium tracking-wide"
            >
              <Link href="/booking" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Book Consultation
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-2 text-white/60"
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm">
              Or call us directly:{" "}
              <a
                href="tel:+16045550123"
                className="text-white hover:text-[#d4af37] transition-colors"
              >
                (604) 555-0123
              </a>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
