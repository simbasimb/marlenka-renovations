"use client";

import { motion } from "motion/react";
import { Phone, ClipboardList, Hammer, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Free Consultation",
    description:
      "We visit your home, discuss your vision, take measurements, and provide expert recommendations tailored to your space.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Detailed Quote",
    description:
      "Receive a comprehensive quote within 24 hours, including material options, labor costs, and project timeline.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Expert Installation",
    description:
      "Our skilled craftsmen execute your project with precision, keeping you informed throughout the process.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Final Walkthrough",
    description:
      "We ensure every detail meets our exacting standards and your complete satisfaction, backed by our 1-year warranty.",
  },
];

export function ProcessSection() {
  return (
    <section className="section-padding bg-[#1a1a1a] text-white">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#d4af37] text-sm font-medium tracking-[0.2em] uppercase"
          >
            How We Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4"
          >
            Our Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-gray-400 text-lg"
          >
            A streamlined approach that ensures your project is completed on
            time, on budget, and beyond expectations.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-[#b8860b]/50 to-transparent" />
              )}

              <div className="relative z-10">
                {/* Step Number */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-[#b8860b]/20 text-[#d4af37]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-4xl font-serif text-[#b8860b]/30">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-serif mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
