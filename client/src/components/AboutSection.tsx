/*
 * ABOUT SECTION — Modernismo Técnico Brasileiro
 * Asymmetric layout: image left, text right
 * Green background with cream text, diagonal clip-path transition
 */

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Award, Users, Handshake } from "lucide-react";

const TEAM_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/equipe-construtora-MTaeKxCoZtBLgXZjWTcGuB.webp";

const values = [
  { icon: Award, title: "Qualidade Garantida", desc: "Imóveis selecionados com rigor e cuidado para melhor custo-benefício." },
  { icon: Handshake, title: "Transparência Total", desc: "Todas as informações do imóvel disponíveis e verificadas." },
  { icon: Users, title: "Atendimento Personalizado", desc: "Cada cliente é único. Encontramos a propriedade ideal para você." },
];

const highlights = [
  "Corretor de imóveis certificado e experiente",
  "Portfólio de imóveis residenciais e comerciais",
  "Consultoria em financiamento com os melhores bancos",
  "Vistoria completa e relatório detalhado de cada propriedade",
  "Equipe dedicada ao seu sucesso na compra do imóvel ideal",
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" ref={ref} className="relative bg-[oklch(0.18_0.04_152)] py-24 lg:py-32">
      {/* Top diagonal */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[oklch(0.985_0.004_90)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }} />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div
            className={`relative transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={TEAM_IMAGE}
                alt="Equipe da construtora"
                className="w-full h-[420px] lg:h-[520px] object-cover"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 bg-[oklch(0.52_0.13_38)] rounded-xl p-4 shadow-xl">
                <div className="font-sora font-extrabold text-white text-3xl leading-none">15+</div>
                <div className="font-inter text-white/80 text-xs mt-1 uppercase tracking-wide">Anos no Mercado</div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[oklch(0.52_0.13_38)]/40 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[oklch(0.52_0.13_38)]/20 rounded-xl -z-10" />
          </div>

          {/* Text Column */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-[oklch(0.52_0.13_38)]/20 border border-[oklch(0.52_0.13_38)]/30 rounded-full px-4 py-1.5 mb-5">
              <span className="font-inter text-xs font-medium text-[oklch(0.75_0.1_38)] tracking-widest uppercase">
                Quem Somos
              </span>
            </div>

            <h2 className="font-sora font-extrabold text-white text-3xl lg:text-4xl leading-tight mb-5">
              Encontrando Imóveis com
              <span className="text-[oklch(0.75_0.1_38)]"> Excelência e Confiança</span>
            </h2>

            <p className="font-inter text-white/70 text-base leading-relaxed mb-6">
              Somos especialistas em venda e locação de imóveis em Vitória e região,
              atuando com excelência há mais de 15 anos no mercado. Com experiência como
              corretor certificado, oferecemos uma consultoria completa para quem deseja
              encontrar o imóvel perfeito, seja para morar ou investir.
            </p>

            <p className="font-inter text-white/70 text-base leading-relaxed mb-8">
              De uma primeira consulta até a assinatura do contrato, acompanhamos cada etapa com
              dedicação, transparência e compromisso com seus interesses. Nosso objetivo é
              encontrar o imóvel ideal que atenda suas necessidades e expectativas.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[oklch(0.65_0.12_152)] flex-shrink-0 mt-0.5" />
                  <span className="font-inter text-white/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Values */}
            <div className="grid gap-4">
              {values.map((val, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4 transition-all duration-500 hover:bg-white/10 ${
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${400 + i * 100}ms` }}
                >
                  <div className="w-10 h-10 bg-[oklch(0.52_0.13_38)]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <val.icon className="w-5 h-5 text-[oklch(0.75_0.1_38)]" />
                  </div>
                  <div>
                    <div className="font-sora font-semibold text-white text-sm mb-1">{val.title}</div>
                    <div className="font-inter text-white/60 text-xs leading-relaxed">{val.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom diagonal */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[oklch(0.985_0.004_90)]"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }} />
    </section>
  );
}
