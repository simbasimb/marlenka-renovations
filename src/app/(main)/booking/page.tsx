"use client";

import { motion } from "motion/react";
import { Calendar, Clock, Phone, Video, MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const consultationTypes = [
  {
    icon: Phone,
    title: "Phone Consultation",
    duration: "15 minutes",
    description: "Quick call to discuss your project scope and get initial guidance.",
    price: "Free",
  },
  {
    icon: MapPin,
    title: "In-Home Estimate",
    duration: "30-45 minutes",
    description: "We visit your home, take measurements, and provide a detailed quote.",
    price: "Free",
  },
  {
    icon: Video,
    title: "Video Consultation",
    duration: "20 minutes",
    description: "Virtual meeting to review your space and discuss design options.",
    price: "Free",
  },
];

const benefits = [
  "No obligation - completely free consultation",
  "Detailed written quote within 24 hours",
  "Expert advice on materials and design",
  "Accurate project timeline estimate",
  "Transparent pricing breakdown",
];

export default function BookingPage() {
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
            Schedule a Visit
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Book a Consultation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            Schedule a free consultation with our team to discuss your project
            and get expert advice.
          </motion.p>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left: Options */}
            <div>
              <h2 className="text-foreground">Choose Your Consultation</h2>
              <p className="mt-4 text-muted-foreground">
                Select the type of consultation that works best for your needs.
                All consultations are completely free with no obligation.
              </p>

              <div className="mt-8 space-y-4">
                {consultationTypes.map((type, index) => (
                  <motion.div
                    key={type.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 bg-card rounded-lg border border-border hover:border-[#b8860b]/30 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-[#b8860b]/10 text-[#b8860b]">
                        <type.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-foreground">
                            {type.title}
                          </h3>
                          <span className="text-[#b8860b] font-medium">
                            {type.price}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {type.duration}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {type.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Benefits */}
              <div className="mt-12">
                <h3 className="font-medium text-foreground mb-4">
                  What You&apos;ll Get
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <CheckCircle className="h-5 w-5 text-[#b8860b] shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Calendar Embed */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card rounded-lg border border-border p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="h-6 w-6 text-[#b8860b]" />
                  <h3 className="text-xl font-serif text-foreground">
                    Select a Time
                  </h3>
                </div>

                {/* Cal.com Embed Placeholder */}
                <div className="aspect-[4/3] bg-secondary/30 rounded-lg flex items-center justify-center">
                  <div className="text-center p-8">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Cal.com calendar will be embedded here
                    </p>
                    <p className="text-sm text-muted-foreground/70 mt-2">
                      Configure NEXT_PUBLIC_CAL_LINK in .env
                    </p>
                    <Button
                      className="mt-6 bg-[#b8860b] hover:bg-[#8b6914] text-white"
                      asChild
                    >
                      <a
                        href="https://cal.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Book via Cal.com
                      </a>
                    </Button>
                  </div>
                </div>

                <p className="mt-6 text-sm text-muted-foreground text-center">
                  Can&apos;t find a suitable time?{" "}
                  <Link
                    href="/contact"
                    className="text-[#b8860b] hover:underline"
                  >
                    Contact us directly
                  </Link>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="luxury-container text-center">
          <h2 className="text-white font-serif">Prefer to Call?</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Our team is available Monday through Saturday, 8am to 6pm. Give us a
            call and we&apos;ll be happy to help.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <a
              href="tel:+16045550123"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#b8860b] hover:bg-[#8b6914] text-white font-medium rounded-lg transition-colors"
            >
              <Phone className="h-5 w-5" />
              (604) 555-0123
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
