/*
 * PROPERTIES SECTION — Modernismo Técnico Brasileiro
 * Dark green background with property cards
 * Filter tabs, price badges, card hover effects
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Maximize2, Tag, ArrowRight, Phone } from "lucide-react";

const CASA_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/imovel-casa-luxo-fHqrtRhEq7gvWDeUNaS4gw.webp";
const APT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/imovel-apartamento-jYysVWFgrtzUJbttqMdVTf.webp";
const TERRENO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663442058302/WkPfvn3xHnVckhFLYshR54/imovel-terreno-4BcsVXkysbb2jdfnWZLf6H.webp";

const properties = [
  {
    id: 1,
    type: "Casa",
    tag: "Destaque",
    tagColor: "oklch(0.52 0.13 38)",
    title: "Casa Triplex com Fino Acabamento",
    location: "Zumbi dos Palmares — Vila Velha, ES",
    price: "R$ 250.000",
    area: "320 m²",
    beds: 3,
    baths: 2,
    image: CASA_IMAGE,
    status: "À Venda",
  },
  {
    id: 2,
    type: "Terreno",
    tag: "Oportunidade",
    tagColor: "oklch(0.32 0.09 152)",
    title: "Dois Lotes Escriturados com Vista para o Mar",
    location: "Praia — Serra, ES",
    price: "R$ 960.000",
    area: "450 m² cada",
    beds: 0,
    baths: 0,
    image: TERRENO_IMAGE,
    status: "À Venda",
  },
  {
    id: 3,
    type: "Casa",
    tag: "Novo",
    tagColor: "oklch(0.45 0.15 270)",
    title: "Casa Rústica com Piscina e Área Gourmet",
    location: "Praia — Serra, ES",
    price: "R$ 529.000",
    area: "200 m²",
    beds: 2,
    baths: 1,
    image: CASA_IMAGE,
    status: "À Venda",
  },
];

const filters = ["Todos", "Casa", "Apartamento", "Terreno"];

export default function PropertiesSection() {
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = activeFilter === "Todos"
    ? properties
    : properties.filter((p) => p.type === activeFilter);

  const handleContact = () => {
    const el = document.querySelector("#contato");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="imoveis" ref={ref} className="relative bg-[oklch(0.18_0.04_152)] py-24 lg:py-32">
      {/* Top diagonal */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[oklch(0.985_0.004_90)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }} />

      <div className="container relative">
        {/* Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-[oklch(0.52_0.13_38)]/20 border border-[oklch(0.52_0.13_38)]/30 rounded-full px-4 py-1.5 mb-5">
              <Tag className="w-3.5 h-3.5 text-[oklch(0.75_0.1_38)]" />
              <span className="font-inter text-xs font-medium text-[oklch(0.75_0.1_38)] tracking-widest uppercase">
                Imóveis Disponíveis
              </span>
            </div>
            <h2 className="font-sora font-extrabold text-white text-3xl lg:text-4xl leading-tight">
              Encontre o Imóvel
              <span className="text-[oklch(0.75_0.1_38)]"> Perfeito para Você</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-inter text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-[oklch(0.52_0.13_38)] border-[oklch(0.52_0.13_38)] text-white"
                    : "bg-transparent border-white/20 text-white/60 hover:border-white/40 hover:text-white/80"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property, i) => (
            <div
              key={property.id}
              className={`group bg-[oklch(0.22_0.05_152)] rounded-2xl overflow-hidden border border-white/10 card-hover transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.04_152)]/60 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className="font-inter text-xs font-semibold text-white px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: property.tagColor }}
                  >
                    {property.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="font-inter text-xs font-medium text-white/90 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {property.status}
                  </span>
                </div>

                {/* Price */}
                <div className="absolute bottom-3 left-3">
                  <span className="font-sora font-bold text-white text-lg leading-none">
                    {property.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[oklch(0.65_0.1_38)]" />
                  <span className="font-inter text-xs text-white/50">{property.location}</span>
                </div>

                <h3 className="font-sora font-bold text-white text-base leading-snug mb-4">
                  {property.title}
                </h3>

                {/* Specs */}
                <div className="flex items-center gap-4 mb-5 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-1.5 text-white/60">
                    <Maximize2 className="w-4 h-4" />
                    <span className="font-inter text-xs">{property.area}</span>
                  </div>
                  {property.beds > 0 && (
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Bed className="w-4 h-4" />
                      <span className="font-inter text-xs">{property.beds} quartos</span>
                    </div>
                  )}
                  {property.baths > 0 && (
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Bath className="w-4 h-4" />
                      <span className="font-inter text-xs">{property.baths} banheiros</span>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <Button
                  onClick={handleContact}
                  className="w-full bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                  Tenho Interesse
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-inter text-white/50 text-sm mb-4">
            Temos muito mais imóveis disponíveis. Entre em contato para ver o portfólio completo.
          </p>
          <Button
            onClick={handleContact}
            variant="outline"
            className="bg-transparent border-white/20 hover:bg-white/10 text-white font-sora font-semibold px-8 py-5 rounded-xl"
          >
            Ver Todos os Imóveis
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Bottom diagonal */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[oklch(0.985_0.004_90)]"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }} />
    </section>
  );
}
