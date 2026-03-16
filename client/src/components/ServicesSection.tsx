/*
 * SERVICES SECTION — Modernismo Técnico Brasileiro
 * Light cream background, card grid with hover lift
 * Green accent colors, Sora headings
 */

import { useEffect, useRef, useState } from "react";
import {
  HardHat,
  Home,
  FileText,
  Ruler,
  Key,
  TrendingUp,
  Wrench,
  MapPin,
} from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "Construção Residencial",
    desc: "Casas e sobrados construídos do zero com materiais de primeira linha, seguindo normas técnicas e cronograma rigoroso.",
    color: "oklch(0.32 0.09 152)",
    bg: "oklch(0.94 0.02 152)",
  },
  {
    icon: Home,
    title: "Venda de Imóveis",
    desc: "Amplo portfólio de casas, apartamentos e terrenos. Encontramos o imóvel ideal para o seu perfil e orçamento.",
    color: "oklch(0.52 0.13 38)",
    bg: "oklch(0.96 0.03 38)",
  },
  {
    icon: FileText,
    title: "Assessoria Jurídica",
    desc: "Suporte completo em documentação, contratos e processos de financiamento imobiliário com segurança jurídica.",
    color: "oklch(0.32 0.09 152)",
    bg: "oklch(0.94 0.02 152)",
  },
  {
    icon: Ruler,
    title: "Projetos Arquitetônicos",
    desc: "Desenvolvimento de projetos personalizados que unem funcionalidade, estética e eficiência construtiva.",
    color: "oklch(0.52 0.13 38)",
    bg: "oklch(0.96 0.03 38)",
  },
  {
    icon: Key,
    title: "Locação de Imóveis",
    desc: "Gestão completa de locação: divulgação, seleção de inquilinos, contratos e administração do imóvel.",
    color: "oklch(0.32 0.09 152)",
    bg: "oklch(0.94 0.02 152)",
  },
  {
    icon: TrendingUp,
    title: "Avaliação Imobiliária",
    desc: "Laudos técnicos de avaliação para compra, venda, inventário ou financiamento com embasamento de mercado.",
    color: "oklch(0.52 0.13 38)",
    bg: "oklch(0.96 0.03 38)",
  },
  {
    icon: Wrench,
    title: "Reformas e Acabamentos",
    desc: "Reformas completas ou parciais com equipe especializada. Transformamos espaços com qualidade e agilidade.",
    color: "oklch(0.32 0.09 152)",
    bg: "oklch(0.94 0.02 152)",
  },
  {
    icon: MapPin,
    title: "Loteamentos",
    desc: "Terrenos em loteamentos planejados com infraestrutura completa, localização privilegiada e documentação regularizada.",
    color: "oklch(0.52 0.13 38)",
    bg: "oklch(0.96 0.03 38)",
  },
];

export default function ServicesSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicos" ref={ref} className="py-24 lg:py-32 bg-[oklch(0.985_0.004_90)]">
      <div className="container">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-[oklch(0.32_0.09_152)]/10 border border-[oklch(0.32_0.09_152)]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="font-inter text-xs font-medium text-[oklch(0.32_0.09_152)] tracking-widest uppercase">
              O Que Fazemos
            </span>
          </div>
          <h2 className="font-sora font-extrabold text-[oklch(0.18_0.04_152)] text-3xl lg:text-4xl leading-tight mb-4">
            Soluções Completas em
            <span className="text-[oklch(0.52_0.13_38)]"> Construção e Imóveis</span>
          </h2>
          <p className="font-inter text-[oklch(0.45_0.02_152)] text-base leading-relaxed">
            Do projeto à entrega, oferecemos todos os serviços que você precisa para
            construir, comprar, vender ou alugar com segurança e tranquilidade.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group bg-white rounded-2xl p-6 border border-[oklch(0.88_0.01_152)] shadow-sm card-hover transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: service.bg }}
              >
                <service.icon
                  className="w-6 h-6"
                  style={{ color: service.color }}
                />
              </div>

              {/* Content */}
              <h3 className="font-sora font-bold text-[oklch(0.18_0.04_152)] text-base mb-2 leading-snug">
                {service.title}
              </h3>
              <p className="font-inter text-[oklch(0.52_0.02_152)] text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Hover indicator */}
              <div
                className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded-full"
                style={{ backgroundColor: service.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
