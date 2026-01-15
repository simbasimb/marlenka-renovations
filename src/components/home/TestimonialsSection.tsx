"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "West Vancouver",
    project: "Master Bathroom Renovation",
    rating: 5,
    text: "Martin and his team transformed our master bathroom into a spa-like retreat. The attention to detail in the tile work is exceptional. Every corner, every edge is perfect. Highly recommend!",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "David Chen",
    location: "Kitsilano",
    project: "Kitchen & Floor Tiling",
    rating: 5,
    text: "We hired Marlenka for our entire main floor renovation. The professionalism from quote to completion was outstanding. The herringbone pattern in our kitchen is the highlight of our home.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Jennifer Walsh",
    location: "North Vancouver",
    project: "Pool & Outdoor Space",
    rating: 5,
    text: "Our pool area looks like something from a luxury resort. Martin's expertise with waterproofing gave us complete confidence. The mosaic work is absolutely stunning. Worth every penny.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-background">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#b8860b] text-sm font-medium tracking-[0.2em] uppercase"
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-foreground"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted-foreground text-lg"
          >
            Our commitment to excellence has earned us the trust of
            Vancouver&apos;s most discerning homeowners.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-card rounded-lg p-8 border border-border hover:border-[#b8860b]/30 transition-colors"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="p-3 rounded-full bg-[#b8860b] text-white">
                  <Quote className="h-4 w-4" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#d4af37] text-[#d4af37]"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${testimonial.image})` }}
                />
                <div>
                  <p className="font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location} · {testimonial.project}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
