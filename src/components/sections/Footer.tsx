"use client";

import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Features", id: "features" },
    { label: "Products", id: "products" },
    { label: "Pricing", id: "pricing" },
    { label: "Demo", id: "demo" },
  ];

  return (
    <footer className="bg-graphite border-t border-slate/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Image
              src="/logos/apis-logo.png"
              alt="APIS Data Systems logo"
              width={180}
              height={60}
              className="h-12 w-auto mb-4"
            />
            <p className="text-offWhite/60 text-sm">
              From Raw to Reliable — Governed Data for Smarter AI
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-offWhite/70 hover:text-honeyGold transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <nav className="space-y-2">
              <a
                href="#"
                className="block text-offWhite/70 hover:text-honeyGold transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="block text-offWhite/70 hover:text-honeyGold transition-colors duration-200"
              >
                Terms of Service
              </a>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate/50 text-center">
          <p className="text-offWhite/60 text-sm">
            © {currentYear} APIS Data Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
