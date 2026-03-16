/*
 * CTA BANNER — Modernismo Técnico Brasileiro
 * Terracotta background, strong call to action
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTABanner() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="bg-[oklch(0.52_0.13_38)] py-20 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container relative">
        <div
          className={`text-center max-w-3xl mx-auto transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-sora font-extrabold text-white text-3xl lg:text-5xl leading-tight mb-5">
            Pronto para Realizar
            <br />
            o Seu Sonho?
          </h2>
          <p className="font-inter text-white/80 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Entre em contato agora e receba uma consultoria gratuita. Vamos encontrar
            a melhor solução para você construir ou adquirir seu imóvel.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={() => handleScroll("#contato")}
              className="bg-white hover:bg-white/90 text-[oklch(0.52_0.13_38)] font-sora font-bold text-base px-8 py-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-xl flex items-center gap-2"
            >
              Solicitar Consultoria Gratuita
              <ArrowRight className="w-5 h-5" />
            </Button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 border border-white/40 text-white font-sora font-semibold text-base px-8 py-6 rounded-xl transition-all duration-200 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
