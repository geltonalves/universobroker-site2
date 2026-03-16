/*
 * TESTIMONIALS SECTION — Modernismo Técnico Brasileiro
 * Light cream background, card carousel layout
 * Star ratings, client photos (initials avatars)
 */

import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo Silva",
    role: "Comprador — Casa de Alto Padrão",
    initials: "CS",
    color: "oklch(0.32 0.09 152)",
    rating: 5,
    text: "Encontrei a casa dos meus sonhos com a ajuda do corretor. Profissional muito atencioso que entendeu perfeitamente o que eu procurava. Toda a negociação foi tranquila e segura. Recomendo!",
  },
  {
    name: "Ana Paula Ferreira",
    role: "Compradora — Apartamento em Condomínio",
    initials: "AF",
    color: "oklch(0.52 0.13 38)",
    rating: 5,
    text: "O corretor me ajudou a encontrar o apartamento perfeito dentro do meu orçamento. Toda a parte burocrática foi resolvida com muita agilidade e segurança. Profissional extremamente competente e atencioso.",
  },
  {
    name: "Roberto Mendes",
    role: "Investidor — Compra de Imóvel para Locação",
    initials: "RM",
    color: "oklch(0.42 0.11 200)",
    rating: 5,
    text: "Comprei um imóvel para investimento através do corretor e o retorno foi excelente. Todo o processo foi conduzido com profissionalismo e transparência. Uma empresa que realmente entende do mercado imobiliário.",
  },
  {
    name: "Mariana Costa",
    role: "Vendedora — Casa de Família",
    initials: "MC",
    color: "oklch(0.32 0.09 152)",
    rating: 5,
    text: "Precisava vender minha casa rapidamente e o corretor conseguiu fechar o negócio em menos de 30 dias, pelo preço justo. Toda a documentação foi cuidada sem nenhum problema. Excelente serviço!",
  },
  {
    name: "Paulo Henrique Alves",
    role: "Comprador — Apartamento Reformado",
    initials: "PA",
    color: "oklch(0.52 0.13 38)",
    rating: 5,
    text: "Comprei um apartamento reformado e fiquei impressionado com a qualidade e a organização de tudo. O corretor foi pontual, cuidadoso e entregou tudo conforme o combinado. Profissional de excelente padrão!",
  },
  {
    name: "Fernanda Lima",
    role: "Locadora — Imóvel Comercial",
    initials: "FL",
    color: "oklch(0.42 0.11 200)",
    rating: 5,
    text: "Aluguei um espaço comercial através do corretor e todo o processo foi muito tranquilo. Contrato claro, atendimento rápido e suporte sempre que precisei. Parceria de longo prazo com certeza.",
  },
];

export default function TestimonialsSection() {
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
    <section ref={ref} className="py-24 lg:py-32 bg-[oklch(0.985_0.004_90)]">
      <div className="container">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-[oklch(0.52_0.13_38)]/20 border border-[oklch(0.52_0.13_38)]/30 rounded-full px-4 py-1.5 mb-5">
            <span className="font-inter text-xs font-medium text-[oklch(0.75_0.1_38)] tracking-widest uppercase">
              Depoimentos
            </span>
          </div>
          <h2 className="font-sora font-extrabold text-[oklch(0.12_0.04_152)] text-3xl lg:text-4xl leading-tight mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="font-inter text-[oklch(0.4_0.02_152)] text-lg">
            Histórias reais de clientes satisfeitos que encontraram seu imóvel ideal conosco.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-[oklch(0.75_0.1_38)] text-[oklch(0.75_0.1_38)]"
                  />
                ))}
              </div>

              {/* Quote Icon */}
              <Quote className="w-6 h-6 text-[oklch(0.52_0.13_38)]/30 mb-3" />

              {/* Text */}
              <p className="font-inter text-[oklch(0.4_0.02_152)] text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: testimonial.color }}
                >
                  <span className="font-sora font-bold text-white text-xs">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <div className="font-sora font-semibold text-[oklch(0.12_0.04_152)] text-sm">
                    {testimonial.name}
                  </div>
                  <div className="font-inter text-[oklch(0.4_0.02_152)] text-xs">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
