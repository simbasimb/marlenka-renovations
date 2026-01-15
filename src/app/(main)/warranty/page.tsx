"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Shield,
  CheckCircle,
  Clock,
  Phone,
  FileText,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const warrantyFeatures = [
  {
    icon: Shield,
    title: "1-Year Workmanship Warranty",
    description:
      "All tile installation work is covered for one full year from project completion. If any issues arise due to our workmanship, we'll fix it at no cost.",
  },
  {
    icon: Clock,
    title: "10-Year Waterproofing Warranty",
    description:
      "Our waterproofing systems in shower areas and wet zones come with an extended 10-year warranty for your peace of mind.",
  },
  {
    icon: CheckCircle,
    title: "Material Guarantee",
    description:
      "Materials we supply carry their manufacturer's warranty. We only work with premium suppliers who stand behind their products.",
  },
];

const coverageItems = [
  "Tile cracking due to improper installation",
  "Grout deterioration from workmanship issues",
  "Loose or lifting tiles",
  "Waterproofing failures in wet areas",
  "Uneven surfaces caused by installation",
  "Pattern or alignment issues",
];

const exclusions = [
  "Normal wear and tear",
  "Damage from impact or misuse",
  "Issues with customer-supplied materials",
  "Changes due to structural movement",
  "Damage from harsh chemicals",
  "Modifications made by others",
];

export default function WarrantyPage() {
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
            Our Commitment
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Warranty Information
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            We stand behind every project with comprehensive warranty coverage
            that protects your investment.
          </motion.p>
        </div>
      </section>

      {/* Warranty Features */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid md:grid-cols-3 gap-8">
            {warrantyFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-lg border border-border hover:border-[#b8860b]/30 transition-colors text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-[#b8860b]/10 text-[#b8860b] mb-6">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Details */}
      <section className="py-16 bg-secondary/30">
        <div className="luxury-container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* What's Covered */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <h2 className="text-foreground">What&apos;s Covered</h2>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <ul className="space-y-4">
                  {coverageItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* What's Not Covered */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="h-6 w-6 text-amber-600" />
                <h2 className="text-foreground">Exclusions</h2>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <ul className="space-y-4">
                  {exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to Claim */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <FileText className="h-12 w-12 text-[#b8860b] mx-auto mb-4" />
              <h2 className="text-foreground">How to Make a Warranty Claim</h2>
              <p className="mt-4 text-muted-foreground">
                If you experience any issues covered under our warranty, contact
                us as soon as possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 bg-card rounded-lg border border-border p-8"
            >
              <div className="grid sm:grid-cols-3 gap-8">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#b8860b] text-white flex items-center justify-center mx-auto mb-4 font-medium">
                    1
                  </div>
                  <h3 className="font-medium text-foreground">Contact Us</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Call or email with details of the issue
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#b8860b] text-white flex items-center justify-center mx-auto mb-4 font-medium">
                    2
                  </div>
                  <h3 className="font-medium text-foreground">Assessment</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We&apos;ll inspect and evaluate the issue
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#b8860b] text-white flex items-center justify-center mx-auto mb-4 font-medium">
                    3
                  </div>
                  <h3 className="font-medium text-foreground">Resolution</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We&apos;ll repair or remedy at no cost
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                asChild
                className="bg-[#b8860b] hover:bg-[#8b6914] text-white"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Contact Support
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+16045550123">Call (604) 555-0123</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#b8860b]">
        <div className="luxury-container text-center">
          <h2 className="text-white font-serif">Quality You Can Trust</h2>
          <p className="mt-4 text-white/90 max-w-xl mx-auto">
            Our warranty is just one part of our commitment to excellence.
            Experience the Marlenka difference.
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="mt-8 bg-white text-[#b8860b] hover:bg-white/90 hover:text-[#8b6914] border-white"
          >
            <Link href="/quote">Get Your Free Quote</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
