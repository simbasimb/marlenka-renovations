import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Clock,
  Award,
  Shield,
  CheckCircle,
} from "lucide-react";

const services = [
  { name: "Bathroom Renovations", href: "/services/bathroom" },
  { name: "Kitchen Tiling", href: "/services/kitchen" },
  { name: "Floor Tiles", href: "/services/floors" },
  { name: "Pools & Outdoor", href: "/services/outdoor" },
  { name: "Waterproofing", href: "/services/waterproofing" },
  { name: "Demolition", href: "/services/demolition" },
];

const quickLinks = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Tile Catalog", href: "/tiles" },
  { name: "Get a Quote", href: "/quote" },
  { name: "Book Consultation", href: "/booking" },
  { name: "FAQ", href: "/faq" },
  { name: "Warranty", href: "/warranty" },
];

const serviceAreas = [
  "West Vancouver",
  "North Vancouver",
  "Kitsilano",
  "Point Grey",
  "Shaughnessy",
  "Coal Harbour",
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Trust Indicators */}
      <div className="border-b border-white/10">
        <div className="luxury-container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-[#b8860b]/20">
                <Award className="h-5 w-5 text-[#b8860b]" />
              </div>
              <div>
                <p className="text-sm font-medium">Premium Quality</p>
                <p className="text-xs text-gray-400">Expert Craftsmanship</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-[#b8860b]/20">
                <Shield className="h-5 w-5 text-[#b8860b]" />
              </div>
              <div>
                <p className="text-sm font-medium">1 Year Warranty</p>
                <p className="text-xs text-gray-400">On All Work</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-[#b8860b]/20">
                <CheckCircle className="h-5 w-5 text-[#b8860b]" />
              </div>
              <div>
                <p className="text-sm font-medium">Licensed & Insured</p>
                <p className="text-xs text-gray-400">Full Protection</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-[#b8860b]/20">
                <Clock className="h-5 w-5 text-[#b8860b]" />
              </div>
              <div>
                <p className="text-sm font-medium">Free Estimates</p>
                <p className="text-xs text-gray-400">24hr Response</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="luxury-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45" />
                <div className="absolute inset-[3px] bg-[#1a1a1a] rounded-sm transform rotate-45" />
                <div className="absolute inset-[6px] bg-gradient-to-br from-[#b8860b] to-[#8b6914] rounded-sm transform rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-medium">Marlenka</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                  Renovations
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium tile installation and renovation services for
              Vancouver&apos;s most discerning homeowners. We transform spaces
              with precision craftsmanship and attention to detail.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-[#b8860b]/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-[#b8860b]/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-[#b8860b]/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-[#b8860b] transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#b8860b] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Service Areas */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Contact Us</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#b8860b] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white font-medium">
                    (604) 555-0123
                  </p>
                  <p className="text-xs text-gray-400">Mon-Sat 8am-6pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#b8860b] mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@marlenkarenovations.com"
                  className="text-sm text-gray-400 hover:text-[#b8860b] transition-colors"
                >
                  info@marlenkarenovations.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#b8860b] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-400">
                  Serving Greater Vancouver
                </p>
              </li>
            </ul>

            <h4 className="text-sm font-medium mb-3">Service Areas</h4>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="luxury-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              © {currentYear} Marlenka Renovations. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-[#b8860b] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-[#b8860b] transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
