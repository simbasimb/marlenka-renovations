"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    description: "Complete bathroom transformations with luxury tile work",
  },
  {
    title: "Kitchen Tiling",
    href: "/services/kitchen",
    description: "Stunning backsplashes and floor tile installations",
  },
  {
    title: "Floor Tiles",
    href: "/services/floors",
    description: "Premium flooring solutions for every room",
  },
  {
    title: "Pools & Outdoor",
    href: "/services/outdoor",
    description: "Swimming pools, jacuzzis, patios, and saunas",
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Tile Catalog", href: "/tiles" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border/50"
          : "bg-transparent"
      )}
    >
      <div className="luxury-container">
        <nav className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              {/* Tile Icon */}
              <div className="w-10 h-10 lg:w-12 lg:h-12 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45 group-hover:rotate-[55deg] transition-transform duration-500" />
                <div className="absolute inset-[3px] bg-white rounded-sm transform rotate-45" />
                <div className="absolute inset-[6px] bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45" />
              </div>
            </div>
            <div className="flex flex-col">
              <span
                className={cn(
                  "font-serif text-xl lg:text-2xl font-medium tracking-tight transition-colors duration-300",
                  isScrolled ? "text-foreground" : "text-foreground"
                )}
              >
                Marlenka
              </span>
              <span
                className={cn(
                  "text-[10px] lg:text-xs uppercase tracking-[0.2em] transition-colors duration-300",
                  isScrolled ? "text-muted-foreground" : "text-muted-foreground"
                )}
              >
                Renovations
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navLinks.map((link) =>
                  link.hasDropdown ? (
                    <NavigationMenuItem key={link.name}>
                      <NavigationMenuTrigger
                        className={cn(
                          "bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent",
                          "text-sm font-medium tracking-wide transition-colors",
                          isScrolled
                            ? "text-foreground hover:text-[#b8860b]"
                            : "text-foreground hover:text-[#b8860b]"
                        )}
                      >
                        {link.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                          {services.map((service) => (
                            <li key={service.title}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={service.href}
                                  className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10 focus:bg-accent/10"
                                >
                                  <div className="text-sm font-medium leading-none text-foreground">
                                    {service.title}
                                  </div>
                                  <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                    {service.description}
                                  </p>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                          <li className="col-span-2">
                            <NavigationMenuLink asChild>
                              <Link
                                href="/services"
                                className="flex items-center justify-center gap-2 p-3 text-sm font-medium text-[#b8860b] hover:underline"
                              >
                                View All Services →
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={link.name}>
                      <Link href={link.href} legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
                            "hover:text-[#b8860b] focus:text-[#b8860b] focus:outline-none",
                            isScrolled ? "text-foreground" : "text-foreground"
                          )}
                        >
                          {link.name}
                        </NavigationMenuLink>
                      </Link>
                    </NavigationMenuItem>
                  )
                )}
              </NavigationMenuList>
            </NavigationMenu>

            {/* CTA Button */}
            <Button
              asChild
              className="bg-[#b8860b] hover:bg-[#8b6914] text-white px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 hover:shadow-lg"
            >
              <Link href="/quote">Get Free Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-10 w-10",
                  isScrolled ? "text-foreground" : "text-foreground"
                )}
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[400px] p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <Link
                    href="/"
                    className="flex items-center gap-3"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="w-8 h-8 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45" />
                      <div className="absolute inset-[2px] bg-white rounded-sm transform rotate-45" />
                      <div className="absolute inset-[4px] bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45" />
                    </div>
                    <span className="font-serif text-lg font-medium">
                      Marlenka
                    </span>
                  </Link>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 overflow-y-auto p-6">
                  <ul className="space-y-2">
                    {navLinks.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-between py-3 text-lg font-medium text-foreground hover:text-[#b8860b] transition-colors border-b border-border/50"
                        >
                          {link.name}
                          {link.hasDropdown && (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Link>
                        {link.hasDropdown && (
                          <ul className="pl-4 mt-2 space-y-2">
                            {services.map((service) => (
                              <li key={service.title}>
                                <Link
                                  href={service.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block py-2 text-sm text-muted-foreground hover:text-[#b8860b] transition-colors"
                                >
                                  {service.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Mobile Footer */}
                <div className="p-6 border-t bg-secondary/50">
                  <Button
                    asChild
                    className="w-full bg-[#b8860b] hover:bg-[#8b6914] text-white py-6 text-base font-medium"
                  >
                    <Link
                      href="/quote"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Get Free Quote
                    </Link>
                  </Button>
                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>Call us: (604) 555-0123</span>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </motion.header>
  );
}
