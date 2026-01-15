"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const faqCategories = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What areas do you serve?",
        answer:
          "We serve the Greater Vancouver area including West Vancouver, North Vancouver, Kitsilano, Point Grey, Shaughnessy, Coal Harbour, Yaletown, Burnaby, and Richmond. Contact us if you're outside these areas—we may still be able to help.",
      },
      {
        question: "How long have you been in business?",
        answer:
          "Marlenka Renovations has been serving Vancouver homeowners for over 15 years. Our team brings decades of combined experience in luxury tile installation and renovation work.",
      },
      {
        question: "Are you licensed and insured?",
        answer:
          "Yes, we are fully licensed and carry comprehensive liability insurance. We're happy to provide proof of insurance upon request. Your property and our workers are fully protected.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "Yes, all our work comes with a 1-year warranty covering workmanship and installation. This warranty gives you peace of mind knowing we stand behind every project we complete.",
      },
    ],
  },
  {
    title: "Pricing & Quotes",
    faqs: [
      {
        question: "How much does tile installation cost?",
        answer:
          "Costs vary depending on the project scope, tile selection, and preparation required. As a general guide, basic tile installation starts around $10-15 per square foot for labor, with premium installations ranging higher. We provide detailed, itemized quotes after assessing your specific project.",
      },
      {
        question: "Is the estimate really free?",
        answer:
          "Absolutely. Our in-home consultations and detailed estimates are completely free with no obligation. We'll visit your space, discuss your vision, and provide a comprehensive quote within 24 hours.",
      },
      {
        question: "What's included in the quote?",
        answer:
          "Our quotes include a complete breakdown of labor costs, material recommendations with pricing, demolition (if needed), waterproofing, and any additional services. There are no hidden fees—what we quote is what you pay.",
      },
      {
        question: "Do you offer financing?",
        answer:
          "We accept various payment methods including credit cards and e-transfers. For larger projects, we can discuss payment schedules. A deposit is typically required to secure your project date.",
      },
    ],
  },
  {
    title: "Project Process",
    faqs: [
      {
        question: "How long will my project take?",
        answer:
          "Project duration depends on scope and complexity. A typical bathroom renovation takes 1-2 weeks, while smaller projects like backsplashes can be completed in 1-2 days. We'll provide an accurate timeline during your consultation.",
      },
      {
        question: "Do I need to be home during the work?",
        answer:
          "You don't need to be home the entire time, but we recommend being available at the start for any questions and at the end for the final walkthrough. We're respectful of your space and clean up daily.",
      },
      {
        question: "Can I supply my own tiles?",
        answer:
          "Yes, you're welcome to supply your own tiles. We recommend consulting with us first to ensure the tiles are suitable for your application. We can also help you source tiles from our preferred suppliers, often at competitive prices.",
      },
      {
        question: "What preparation do I need to do?",
        answer:
          "We handle most preparation, but we ask that the work area be cleared of personal items. For bathroom projects, ensure the space is accessible. We'll discuss specific preparation requirements during our consultation.",
      },
    ],
  },
  {
    title: "Technical Questions",
    faqs: [
      {
        question: "Do you handle waterproofing?",
        answer:
          "Yes, waterproofing is a critical part of our bathroom and wet area installations. We use industry-leading waterproofing systems and offer a 10-year warranty on waterproofing work in shower areas.",
      },
      {
        question: "Can you install heated floors?",
        answer:
          "Absolutely. We're experienced with various heated floor systems and can install them as part of your tile project. Heated floors are popular in bathrooms and can be discussed during your consultation.",
      },
      {
        question: "What types of tile do you work with?",
        answer:
          "We work with all tile types including porcelain, ceramic, natural stone (marble, travertine, slate), mosaics, and large format tiles. Our expertise allows us to handle even the most challenging materials and installations.",
      },
      {
        question: "Do you do demolition?",
        answer:
          "Yes, we offer full demolition services as part of renovation projects. This includes removing existing tile, preparing surfaces, and disposing of debris. Demolition is always quoted separately so you know exactly what you're paying for.",
      },
    ],
  },
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-5 text-left"
      >
        <span className="font-medium text-foreground pr-4">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted-foreground leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2574&auto=format&fit=crop')`,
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
            Help Center
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-white font-serif max-w-3xl"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-white/80 text-lg max-w-2xl"
          >
            Find answers to common questions about our services, process, and
            policies.
          </motion.p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="mb-12"
              >
                <h2 className="text-xl font-serif text-foreground mb-6">
                  {category.title}
                </h2>
                <div className="bg-card rounded-lg border border-border p-6">
                  {category.faqs.map((faq) => (
                    <FAQItem
                      key={faq.question}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-secondary/30">
        <div className="luxury-container text-center">
          <MessageCircle className="h-12 w-12 text-[#b8860b] mx-auto mb-4" />
          <h2 className="text-foreground font-serif">Still Have Questions?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Can&apos;t find what you&apos;re looking for? Our team is here to
            help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-[#b8860b] hover:bg-[#8b6914] text-white"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="tel:+16045550123">Call (604) 555-0123</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
