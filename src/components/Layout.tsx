import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X, ChevronRight, Phone, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { config } from "@/config";
import { Button } from "@/components/ui/button";

function Header() {
  const [location] = useLocation();
  const { items: { length: itemCount }, itemCount: totalUnits } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Custom Packaging", path: "/custom-packaging" },
    { label: "Bulk Inquiry", path: "/bulk-inquiry" },
    { label: "About Us", path: "/about" },
  ];

  return (
    <header onKeyDown={event => { if (event.key === "Escape") setMobileMenuOpen(false); }} className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src={`${import.meta.env.BASE_URL}PackFolio_logo.png`}
              alt="PackFolio"
              className="h-12 lg:h-14 w-auto object-contain group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.path}
                className={`text-base font-medium transition-colors hover:text-primary ${(location === link.path || location.startsWith(link.path + "/")) ? "text-orange-700 font-semibold" : "text-gray-600"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button asChild size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-white border-none rounded-full px-4 h-9 lg:h-10 lg:px-5 text-sm lg:text-[15px] font-semibold hidden sm:flex items-center gap-2">
              <a href={`https://wa.me/91${config.WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </Button>
            <Link aria-label={itemCount ? `Cart, ${itemCount} ${itemCount === 1 ? "selection" : "selections"}` : "Cart"} href="/cart" className="relative group p-2">
              <ShoppingCart className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
              {itemCount > 0 && (
                <span key={totalUnits} className="quantity-feedback absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>

            <button
              aria-label="Toggle navigation" aria-expanded={mobileMenuOpen} className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 max-h-[calc(100dvh-5rem)] overflow-auto bg-background border-b border-border shadow-lg p-4 lg:hidden flex flex-col gap-4 animate-in slide-in-from-top-2">
          {navLinks.map(link => (
            <Link
              key={link.label}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-secondary/50 rounded-xl text-foreground font-medium flex justify-between items-center"
            >
              {link.label}
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background/80 pt-16 pb-8 border-t border-border/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img
                src={`${import.meta.env.BASE_URL}PackFolio_logo.png`}
                alt="PackFolio"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              {config.COMPANY_TAGLINE}. We provide premium B2B packaging solutions tailored for eCommerce sellers.
            </p>
            <a className="inline-block mt-5 underline" href="https://www.google.com/maps/search/?api=1&query=Meerut%2C+Uttar+Pradesh" target="_blank" rel="noopener noreferrer">View Meerut on Google Maps (new tab)</a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li><Link href="/products/courier-bags" className="hover:text-white transition-colors">Courier Bags</Link></li>
              <li><Link href="/products/bubble-mailers" className="hover:text-white transition-colors">Bubble Mailers</Link></li>
              <li><Link href="/products/corrugated-boxes" className="hover:text-white transition-colors">Corrugated Boxes</Link></li>
              <li><Link href="/products/thermal-rolls" className="hover:text-white transition-colors">Thermal Rolls</Link></li>
              <li><Link href="/products/tapes-accessories" className="hover:text-white transition-colors">Tapes & Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-white">Cookies &amp; Storage Settings</Link></li>
              <li><Link href="/refunds" className="hover:text-white">Refunds &amp; Cancellations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="p-2 bg-white/10 rounded-full mt-1">
                <a aria-label="Call PackFolio" href={`tel:+91${config.WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-white" />
                  </a>
                </div>
                <div>
                  <a aria-label="Call PackFolio" href={`tel:+91${config.WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    +91 {config.WHATSAPP_NUMBER}
                  </a>
                  <p className="text-xs">{config.WORKING_HOURS}</p>
                </div>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-white">Location:</span>
                <span>{config.COMPANY_LOCATION}</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-white">Email:</span>
                <a href={`mailto:${config.EMAIL}`} className="hover:text-white transition-colors">
                  <span>{config.EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
          <p>&copy; {new Date().getFullYear()} {config.COMPANY_NAME}. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with <span className="text-red-500">♥</span> for eCommerce Sellers
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [path] = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:p-4 focus:bg-white">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-grow pt-20 lg:pt-[5.5rem]">
        {children}
      </main>
      <Footer />
      {path !== "/cart" && !/^\/products\/[^/]+\/[^/]+/.test(path) && <FloatingWhatsApp />}
    </div>
  );
}
