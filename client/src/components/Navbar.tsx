/*
 * NAVBAR — Modernismo Técnico Brasileiro
 * Deep green background with terracotta CTA button
 * Sticky with backdrop blur on scroll
 */

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Building2, Phone } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Imóveis", href: "#imoveis" },
  { label: "Contato", href: "#contato" },
];

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/logo-universo-broker_74321d07.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.18_0.04_152)]/95 backdrop-blur-md shadow-lg"
          : "bg-[oklch(0.18_0.04_152)]"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); handleNavClick("#inicio"); }}
            className="flex items-center gap-2.5 group"
          >
            <img src={LOGO_URL} alt="Universo Broker" className="h-12 w-auto" />
            <div className="flex flex-col leading-none">
              <span className="font-sora font-800 text-white text-sm tracking-tight">
                Universo Broker
              </span>
              <span className="font-inter text-[oklch(0.52_0.13_38)] text-xs font-medium tracking-widest uppercase">
                Imóveis
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-inter text-sm font-medium text-white/80 hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[oklch(0.52_0.13_38)] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+552799944634"
              className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-inter transition-colors"
            >
              <Phone className="w-4 h-4" />
              (27) 99944-6342
            </a>
            <Button
              onClick={() => handleNavClick("#contato")}
              className="bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-semibold text-sm px-5 rounded-lg transition-all duration-200 hover:scale-105"
            >
              Fale Conosco
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[oklch(0.15_0.04_152)] border-t border-white/10">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-inter text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href="tel:+552799944634"
                className="flex items-center gap-2 text-white/70 px-4 py-2 text-sm font-inter"
              >
                <Phone className="w-4 h-4" />
                (27) 99944-6342
              </a>
              <Button
                onClick={() => handleNavClick("#contato")}
                className="bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-semibold mx-4 rounded-lg"
              >
                Fale Conosco
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
