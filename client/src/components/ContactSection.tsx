/*
 * CONTACT SECTION — Modernismo Técnico Brasileiro
 * Dark green background, contact form + info cards
 * WhatsApp CTA prominent, form with validation feedback
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefone / WhatsApp",
    value: "(27) 99944-6342",
    sub: "Seg a Sáb, 8h às 18h",
    href: "tel:+552799944634",
  },
  {
    icon: Mail,
    title: "E-mail",
    value: "Universobrokerltda@gmail.com",
    sub: "Respondemos em até 24h",
    href: "mailto:Universobrokerltda@gmail.com",
  },
  {
    icon: MapPin,
    title: "Endereço",
    value: "Rua São Francisco, 31 — Centro",
    sub: "Vitória, ES — CEP 29015-200",
    href: "#",
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    value: "Segunda a Sexta: 8h — 18h",
    sub: "Sábado: 8h — 13h",
    href: "#",
  },
];

const interests = [
  "Comprar Imóvel",
  "Vender Imóvel",
  "Construção",
  "Reforma",
  "Locação",
  "Avaliação",
];

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse em ${selectedInterest || "imóveis/construção"}. Poderia me dar mais informações?`
  );

  return (
    <section id="contato" ref={ref} className="relative bg-[oklch(0.18_0.04_152)] py-24 lg:py-32">
      {/* Top diagonal */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[oklch(0.985_0.004_90)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }} />

      <div className="container relative">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-[oklch(0.52_0.13_38)]/20 border border-[oklch(0.52_0.13_38)]/30 rounded-full px-4 py-1.5 mb-5">
            <MessageCircle className="w-3.5 h-3.5 text-[oklch(0.75_0.1_38)]" />
            <span className="font-inter text-xs font-medium text-[oklch(0.75_0.1_38)] tracking-widest uppercase">
              Entre em Contato
            </span>
          </div>
          <h2 className="font-sora font-extrabold text-white text-3xl lg:text-4xl leading-tight mb-4">
            Vamos Conversar Sobre
            <span className="text-[oklch(0.75_0.1_38)]"> Seu Projeto</span>
          </h2>
          <p className="font-inter text-white/60 text-base leading-relaxed">
            Preencha o formulário ou entre em contato diretamente pelo WhatsApp.
            Respondemos rapidamente e sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div
            className={`lg:col-span-2 space-y-4 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            {contactInfo.map((info, i) => (
              <a
                key={i}
                href={info.href}
                className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors group"
              >
                <div className="w-10 h-10 bg-[oklch(0.52_0.13_38)]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[oklch(0.52_0.13_38)]/30 transition-colors">
                  <info.icon className="w-5 h-5 text-[oklch(0.75_0.1_38)]" />
                </div>
                <div>
                  <div className="font-inter text-white/50 text-xs uppercase tracking-wide mb-0.5">
                    {info.title}
                  </div>
                  <div className="font-sora font-semibold text-white text-sm">
                    {info.value}
                  </div>
                  <div className="font-inter text-white/40 text-xs mt-0.5">
                    {info.sub}
                  </div>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/552799944634?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-sora font-bold text-base rounded-xl p-4 transition-all duration-200 hover:scale-105 shadow-lg shadow-[#25D366]/20 mt-6"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {submitted ? (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-[oklch(0.32_0.09_152)]/30 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[oklch(0.65_0.12_152)]" />
                </div>
                <h3 className="font-sora font-bold text-white text-xl mb-2">
                  Mensagem Enviada!
                </h3>
                <p className="font-inter text-white/60 text-sm max-w-xs">
                  Obrigado pelo contato. Retornaremos em breve com as melhores opções para você.
                </p>
                <Button
                  onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", message: "" }); }}
                  className="mt-6 bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-semibold rounded-xl"
                >
                  Enviar Nova Mensagem
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
              >
                <h3 className="font-sora font-bold text-white text-lg mb-6">
                  Envie sua Mensagem
                </h3>

                {/* Interest Tags */}
                <div>
                  <label className="font-inter text-white/50 text-xs uppercase tracking-wide mb-3 block">
                    Qual é o seu interesse?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => setSelectedInterest(interest)}
                        className={`font-inter text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200 ${
                          selectedInterest === interest
                            ? "bg-[oklch(0.52_0.13_38)] border-[oklch(0.52_0.13_38)] text-white"
                            : "bg-transparent border-white/20 text-white/60 hover:border-white/40 hover:text-white/80"
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-white/50 text-xs uppercase tracking-wide mb-2 block">
                      Nome Completo *
                    </label>
                    <Input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[oklch(0.52_0.13_38)] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-white/50 text-xs uppercase tracking-wide mb-2 block">
                      Telefone / WhatsApp *
                    </label>
                    <Input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(11) 99999-9999"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[oklch(0.52_0.13_38)] rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-inter text-white/50 text-xs uppercase tracking-wide mb-2 block">
                    E-mail
                  </label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="seu@email.com.br"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[oklch(0.52_0.13_38)] rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-inter text-white/50 text-xs uppercase tracking-wide mb-2 block">
                    Mensagem *
                  </label>
                  <Textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Descreva o que você precisa..."
                    rows={4}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[oklch(0.52_0.13_38)] rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[oklch(0.52_0.13_38)] hover:bg-[oklch(0.47_0.13_38)] text-white font-sora font-bold text-base py-6 rounded-xl transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
