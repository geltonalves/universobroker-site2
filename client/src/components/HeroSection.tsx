/*
 * HERO SECTION — Modernismo Técnico Brasileiro
 * Full-bleed image with dark overlay, asymmetric text layout
 * Strong Sora typography, terracotta CTA
 */

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, MapPin, Home, Building } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/hero-casa-luxo-nPnavami25gLEHhrZjpYz9.webp";;

const stats = [
  { value: "15+", label: "Anos de Experiência" },
  { value: "200+", label: "Imóveis Entregues" },
  { value: "98%", label: "Clientes Satisfeitos" },
  { value: "50+", label: "Projetos em Andamento" },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Canteiro de obras da construtora"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay — dark green tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.12_0.05_152)]/90 via-[oklch(0.12_0.05_152)]/70 to-[oklch(0.12_0.05_152)]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.05_152)]/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col justify-center container pt-28 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-[oklch(0.52_0.13_38)]/20 border border-[oklch(0.52_0.13_38)]/40 rounded-full px-4 py-1.5 mb-6 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[oklch(0.75_0.1_38)]" />
            <span className="font-inter text-xs font-medium text-[oklch(0.85_0.08_38)] tracking-wide uppercase">
              Especialista em Imóveis — Vitória, ES
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className={`font-sora font-extrabold text-white leading-[1.05] mb-6 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Encontre Seu Imóvel
            <br />
            <span className="text-[oklch(0.75_0.1_38)]">de Alto Padrão</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`font-inter text-white/75 text-lg leading-relaxed max-w-xl mb-10 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Especialista em imóveis de alto padrão em Vitória. Oferecemos as melhores
            propriedades com consultoria personalizada para encontrar seu lar ideal.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Button
              onClick={() => handleScroll("#imoveis")}
              className="bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-semibold text-base px-7 py-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-[oklch(0.52_0.13_38)]/30 flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              Ver Imóveis
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => handleScroll("#contato")}
              variant="outline"
              className="bg-white/10 border-white/30 hover:bg-white/20 text-white font-sora font-semibold text-base px-7 py-6 rounded-xl transition-all duration-200 flex items-center gap-2"
            >
              <Building className="w-5 h-5" />
              Construir Comigo
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative bg-[oklch(0.18_0.04_152)]/90 backdrop-blur-sm border-t border-white/10">
        <div className="container py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`text-center lg:px-8 transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${400 + i * 100}ms` }}
              >
                <div className="font-sora font-extrabold text-[oklch(0.75_0.1_38)] text-3xl leading-none mb-1">
                  {stat.value}
                </div>
                <div className="font-inter text-white/60 text-xs font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => handleScroll("#sobre")}
        className="absolute bottom-28 right-8 hidden lg:flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
      >
        <span className="font-inter text-xs tracking-widest uppercase rotate-90 mb-2">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
