import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

const navLinks = [
  { label: "Shërbimet", href: "#sherbimet" },
  { label: "Rreth Nesh", href: "#rreth-nesh" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl"
        >
          Duart e Ngrohta
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}

          {/* PAGE LINK (IMPORTANT FIX) */}
          <Link
            to="/karriera" //problem here: Type '"/karriera"' is not assignable to type '"." | ".." | "/"'.
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
          >
            Bëhu Pjesë e Ekipit
          </Link>
        </nav>

        {/* Call button */}
        <a
          href="tel:+355695681206"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 md:inline-flex"
        >
          <Phone size={16} />
          Na Telefononi
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 md:hidden">
          
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-sm font-medium text-foreground/70"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}

          {/* Careers page link */}
          <Link
            to="/karriera"
            className="block py-3 text-sm font-medium text-foreground/70"
            onClick={() => setMobileOpen(false)}
          >
            Bëhu Pjesë e Ekipit
          </Link>

          <a
            href="tel:+355695681206"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <Phone size={16} />
            Na Telefononi
          </a>
        </div>
      )}
    </header>
  );
}