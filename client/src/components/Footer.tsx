/*
 * FOOTER — Modernismo Técnico Brasileiro
 * Dark green, organized columns, copyright
 */

import { Building2, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Imóveis", href: "#imoveis" },
  { label: "Contato", href: "#contato" },
];

const services = [
  "Construção Residencial",
  "Venda de Imóveis",
  "Locação",
  "Projetos Arquitetônicos",
  "Reformas",
  "Avaliação Imobiliária",
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[oklch(0.12_0.04_152)] border-t border-white/10">
      <div className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-[oklch(0.52_0.13_38)] rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-sora font-extrabold text-white text-base tracking-tight">
                  Universo Broker
                </span>
                <span className="font-inter text-[oklch(0.52_0.13_38)] text-xs font-medium tracking-widest uppercase">
                  Imóveis
                </span>
              </div>
            </div>
            <p className="font-inter text-white/50 text-sm leading-relaxed mb-6">
              Universo Broker é especialista em venda e locação de imóveis em Vitória e região.
              Oferecemos as melhores opções de imóveis com atendimento personalizado.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-[oklch(0.52_0.13_38)] rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm uppercase tracking-widest mb-5">
              Navegação
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="font-inter text-white/50 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[oklch(0.52_0.13_38)] rounded-full group-hover:w-2 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm uppercase tracking-widest mb-5">
              Serviços
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#servicos"
                    onClick={(e) => { e.preventDefault(); handleNavClick("#servicos"); }}
                    className="font-inter text-white/50 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[oklch(0.52_0.13_38)] rounded-full group-hover:w-2 transition-all duration-200" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm uppercase tracking-widest mb-5">
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[oklch(0.65_0.1_38)] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-inter text-white/70 text-sm">(27) 99944-6342</div>
                <div className="font-inter text-white/40 text-xs">WhatsApp disponível</div>
              </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[oklch(0.65_0.1_38)] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-inter text-white/70 text-sm">Universobrokerltda@gmail.com</div>
                <div className="font-inter text-white/40 text-xs">Respondemos em 24h</div>
              </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[oklch(0.65_0.1_38)] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-inter text-white/70 text-sm">Rua São Francisco, 31 — Centro</div>
                <div className="font-inter text-white/40 text-xs">Vitória, ES — CEP 29015-200</div>
              </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-white/30 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Universo Broker Imóveis LTDA. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-inter text-white/30 hover:text-white/60 text-xs transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="font-inter text-white/30 hover:text-white/60 text-xs transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
