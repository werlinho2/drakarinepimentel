"use client";

import Image from "next/image";
import { ShieldCheck, Sparkles, MessageCircle, Star, Quote, Smile, Stethoscope, MapPin, Phone, Camera, Clock, Image as ImageIcon } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function ServiceCard({ title, desc, img, Icon, delay }: { title: string, desc: string, img: string, Icon: any, delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      data-active={isInView ? "true" : "false"}
      className="relative bg-background p-8 rounded-3xl shadow-sm transition-all border border-primary/10 group overflow-hidden md:cursor-pointer outline-none data-[active=true]:-translate-y-2 data-[active=true]:shadow-xl md:hover:-translate-y-2 md:hover:shadow-xl"
    >
      <div className="absolute inset-0 z-0 opacity-0 data-[active=true]:opacity-100 md:group-hover:opacity-100 transition-opacity duration-1000 delay-300 md:delay-0">
        <Image src={img} alt={title} fill className="object-cover object-top scale-110 data-[active=true]:scale-100 md:group-hover:scale-100 transition-transform duration-1000 delay-300 md:delay-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
      </div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 data-[active=true]:bg-white/20 md:group-hover:bg-white/20 transition-colors duration-500 backdrop-blur-sm">
          <Icon className="w-8 h-8 text-primary data-[active=true]:text-white md:group-hover:text-white transition-colors" />
        </div>
        <h3 className="font-bold text-xl mb-4 text-text-main data-[active=true]:text-white md:group-hover:text-white transition-colors duration-500">{title}</h3>
        <p className="text-text-light text-sm leading-relaxed data-[active=true]:text-white/90 md:group-hover:text-white/90 transition-colors duration-500">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="inicio" className="relative pt-0 md:pt-6 pb-12 overflow-hidden z-0 bg-background">

        {/* --- DESKTOP HERO CARD --- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden md:flex relative container mx-auto max-w-[1200px] min-h-[65vh] max-h-[85vh] bg-surface rounded-[3.5rem] border border-primary/10 shadow-2xl overflow-hidden items-stretch"
        >
          {/* Subtle Background Pattern/Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-surface to-primary/5 z-0" />

          {/* Left Side: Content */}
          <div className="relative z-20 w-1/2 flex flex-col justify-center px-12 lg:px-20 py-16 gap-8">

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-background/80 px-5 py-2.5 rounded-full border border-primary/20 w-fit text-text-main text-xs font-semibold tracking-widest shadow-sm uppercase"
            >
              CRO ES 5554
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col gap-2"
            >
              <h1 className="font-heading text-6xl lg:text-7xl font-medium leading-[1.05] text-text-main">
                Referência em<br />Ortodontia
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-lg lg:text-xl text-text-main/80 leading-relaxed font-medium max-w-md"
            >
              Ortodontia humanizada e de alta performance. Um atendimento planejado sob medida, focado na sua saúde e beleza.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="pt-2 flex flex-col xl:flex-row gap-4 items-start xl:items-center"
            >
              <a href="https://wa.me/5527997718589?text=Ol%C3%A1%20Dra.%20Karine%2C%20vim%20atrav%C3%A9s%20do%20site%20e%20gostaria%20de%20agendar%20uma%20consulta." target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 w-fit text-sm tracking-wide uppercase">
                Agendar Consulta <MessageCircle className="w-5 h-5 fill-current" />
              </a>
            </motion.div>

          </div>

          {/* Right Side: Image */}
          <div className="relative z-10 w-1/2 flex items-stretch justify-center bg-primary/5">
            {/* Soft fade between text and image */}
            <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-surface to-transparent z-20 pointer-events-none" />

            <div className="relative w-full h-full">
              <Image
                src="/dra-karine.png"
                alt="Dra. Karine Pimentel"
                fill
                className="object-cover object-[center_top]"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* --- MOBILE HERO --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full relative px-4 pt-6 md:hidden z-10 shrink-0"
        >
          {/* Arched Image Container */}
          <div className="relative w-full aspect-[4/5] max-h-[55vh] rounded-t-[120px] overflow-hidden shadow-sm bg-primary/5">
            <Image
              src="/dra-karine.png"
              alt="Dra. Karine Pimentel"
              fill
              className="object-cover object-[center_top]"
              priority
            />
            {/* Gradient at bottom to blend with the text section */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
          </div>

          {/* Floating Badges (Mobile) */}
          <div className="absolute right-0 bottom-6 flex flex-col gap-2 items-end z-20 pr-6">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-white/40 flex items-center gap-2 text-[11px] font-semibold text-text-main">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              Especialista em Ortodontia
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-white/40 flex items-center gap-2 text-[11px] font-semibold text-text-main">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Invisalign Doctor
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-white/40 flex items-center gap-2 text-[11px] font-semibold text-text-main">
              <Stethoscope className="w-3.5 h-3.5 text-primary" />
              Mestre pela UFES
            </motion.div>
          </div>
        </motion.div>

        <div className="container mx-auto relative z-20 px-6 mt-4 md:hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col gap-5 max-w-xl"
          >
            {/* Mobile Title & Subtitle */}
            <div className="flex flex-col gap-2 pt-2 z-20 relative">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-text-light uppercase">
                Ortodontista | CRO ES 5554
              </p>
              <h1 className="font-heading text-[2.5rem] leading-tight font-medium text-text-main">
                Dra. Karine Pimentel
              </h1>
              <a href="https://instagram.com/drakarinepimentel" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-main/70 hover:text-primary transition-colors mt-1 mb-1 w-fit">
                <Camera className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">@drakarinepimentel</span>
              </a>
            </div>

            <p className="text-base text-text-main leading-relaxed font-medium">
              Ortodontia de alta performance, estética e tecnologia avançada. Um atendimento focado na sua saúde e beleza, em Vitória.
            </p>

            <div className="flex flex-col gap-4 pt-2">
              <a href="https://wa.me/5527997718589?text=Ol%C3%A1%20Dra.%20Karine%2C%20vim%20atrav%C3%A9s%20do%20site%20e%20gostaria%20de%20agendar%20uma%20consulta" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold text-center transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 w-fit uppercase tracking-wide text-sm">
                Agendar Consulta <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tratamentos Section */}
      <section id="tratamentos" className="py-24 bg-surface px-6 overflow-hidden">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-text-main">Nossos Tratamentos</h2>
            <p className="text-text-light text-lg">
              Soluções ortodônticas exclusivas, aliando tecnologia de ponta, estética premium e o máximo de conforto.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              title="Ortopedia Infantil"
              desc="Intervenção precoce para guiar o crescimento ósseo e prevenir problemas ortodônticos. Cuidado lúdico e humanizado."
              img="/service_ortopedia_infantil.png"
              Icon={Smile}
              delay={0.1}
            />
            <ServiceCard
              title="Aparelho Fixo"
              desc="Opções metálicas e estéticas de alto padrão para um alinhamento preciso, corrigindo mordidas com eficiência e beleza."
              img="/service_aparelho_fixo.png"
              Icon={Sparkles}
              delay={0.2}
            />
            <ServiceCard
              title="Invisalign®"
              desc="Alinhadores transparentes removíveis. Conforto absoluto, discrição máxima e resultados previsíveis usando escaneamento 3D."
              img="/service_invisalign.png"
              Icon={ShieldCheck}
              delay={0.3}
            />
            <ServiceCard
              title="Bruxismo"
              desc="Diagnóstico preciso para alívio de dores orofaciais e proteção dos dentes contra desgastes severos com placas de alta tecnologia."
              img="/service_bruxismo.png"
              Icon={Stethoscope}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Sobre Mim Section */}
      <section id="sobre" className="py-24 px-6 bg-background overflow-hidden">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl border border-primary/20">
              <Image
                src="/dra-karine.png"
                alt="Dra. Karine Pimentel"
                fill
                className="object-cover object-[center_top]"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 flex flex-col gap-6"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-main">
              Acolhimento e <span className="text-primary">Excelência</span>
            </h2>
            <p className="text-text-light leading-relaxed text-lg">
              Sou a Dra. Karine Pimentel, e minha missão é proporcionar muito mais do que estética. Acredito firmemente que um sorriso saudável transforma a forma como você se relaciona com o mundo e, principalmente, com si mesmo.
            </p>
            <p className="text-text-light leading-relaxed text-lg">
              Com formação rigorosa e atualização constante nas mais modernas técnicas ortodônticas do mundo, ofereço um atendimento planejado sob medida na minha clínica em Vitória.
            </p>
            <ul className="space-y-4 mt-6 bg-surface/60 backdrop-blur-md md:bg-surface md:backdrop-blur-none p-8 rounded-3xl border border-primary/10 shadow-lg">
              <li className="flex items-center gap-4 text-text-main font-medium">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                Especialista em Ortodontia (UERJ) e Invisalign Doctor
              </li>
              <li className="flex items-center gap-4 text-text-main font-medium">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                Graduada e Mestre pela UFES
              </li>
              <li className="flex items-center gap-4 text-text-main font-medium">
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                CRO-ES 5554
              </li>
            </ul>
            <div className="mt-6">
              <a href="https://instagram.com/drakarinepimentel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-6 py-3 rounded-full font-bold transition-all w-fit text-sm uppercase tracking-wide">
                <Camera className="w-5 h-5" />
                @drakarinepimentel
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-surface px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-text-main">O que dizem nossos pacientes</h2>
            <p className="text-text-light text-lg">
              Resultados reais de quem confiou sua saúde e estética ao nosso cuidado.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {/* Review 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-background p-10 rounded-3xl border border-primary/10 shadow-lg relative group hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              <div className="flex text-primary mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-text-light leading-relaxed mb-8 italic text-lg">
                &quot;Excelente profissional! Super atenciosa, explicou todo o meu tratamento de forma clara. Meu resultado com o Invisalign foi muito mais rápido do que eu imaginava!&quot;
              </p>
              <div className="flex items-center gap-4 border-t border-primary/10 pt-6">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center font-bold text-white text-xl shadow-md">
                  M
                </div>
                <div>
                  <p className="font-bold text-text-main">Mariana Costa</p>
                  <p className="text-sm text-text-light">Paciente Invisalign</p>
                </div>
              </div>
            </motion.div>

            {/* Review 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-background p-10 rounded-3xl border border-primary/10 shadow-lg relative group hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              <div className="flex text-primary mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-text-light leading-relaxed mb-8 italic text-lg">
                &quot;A Dra. Karine tem mãos de fada. Muito cuidadosa, o consultório é impecável e o atendimento é sempre pontual. Recomendo de olhos fechados a todos em Vitória.&quot;
              </p>
              <div className="flex items-center gap-4 border-t border-primary/10 pt-6">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center font-bold text-white text-xl shadow-md">
                  L
                </div>
                <div>
                  <p className="font-bold text-text-main">Lucas Ferreira</p>
                  <p className="text-sm text-text-light">Paciente Ortodontia</p>
                </div>
              </div>
            </motion.div>

            {/* Review 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-background p-10 rounded-3xl border border-primary/10 shadow-lg relative group hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              <div className="flex text-primary mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-text-light leading-relaxed mb-8 italic text-lg">
                &quot;Levei meu filho para iniciar o tratamento com aparelho e a paciência dela com crianças é admirável. Ele adora ir às consultas e o progresso está sendo ótimo.&quot;
              </p>
              <div className="flex items-center gap-4 border-t border-primary/10 pt-6">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center font-bold text-white text-xl shadow-md">
                  A
                </div>
                <div>
                  <p className="font-bold text-text-main">Ana Paula Silva</p>
                  <p className="text-sm text-text-light">Mãe de Paciente</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <a href="https://www.google.com/search?q=Karine+Pimentel+Ortodontia" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-bold transition-colors text-lg">
              Ver todas as 27 avaliações no Google <span className="text-2xl">→</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Nosso Espaço & Mapa Section */}
      <section className="py-24 px-6 bg-background overflow-hidden">
        <div className="container mx-auto">
          {/* Fotos do Espaço */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-text-main">Conheça nosso espaço</h2>
            <p className="text-text-light text-lg">
              Um ambiente moderno, elegante e acolhedor, pensado em cada detalhe para o seu conforto.
            </p>
          </motion.div>

          {/* Grid de Fotos (Placeholders) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md group">
              <Image src="/space_recepcao.png" alt="Recepção da Clínica" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md group">
              <Image src="/space_cadeira.png" alt="Cadeira do Consultório" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md group">
              <Image src="/space_equipamentos.png" alt="Equipamentos de Alta Tecnologia" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md group">
              <Image src="/space_detalhe.png" alt="Detalhe do Espaço" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
          </motion.div>

          {/* Estrutura Planejada + Mapa */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto border border-primary/20 rounded-[2rem] p-8 md:p-10 bg-surface shadow-xl"
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Text Left */}
              <div className="flex flex-col gap-5">
                <h3 className="font-heading text-3xl md:text-4xl font-bold text-text-main">
                  Estrutura planejada para o seu bem-estar
                </h3>
                <p className="text-text-light leading-relaxed">
                  Localizada no prestigiado Ed. Praia Trade Center, nossa clínica alia tecnologia ortodôntica de ponta a um atendimento humanizado e exclusivo.
                </p>
                <p className="text-text-light leading-relaxed">
                  Fácil acesso, segurança e uma vista privilegiada de Vitória para tornar a sua visita ao dentista um momento agradável e relaxante.
                </p>
              </div>

              {/* Map & Details Right */}
              <div className="flex flex-col gap-6">
                <div className="h-[200px] w-full rounded-xl overflow-hidden border border-primary/10 shadow-sm">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Ed.%20Praia%20Trade%20Center,%20Vit%C3%B3ria%20-%20ES&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  ></iframe>
                </div>
                <div className="flex flex-col gap-4 px-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-text-main text-sm mb-0.5">Localização</p>
                      <p className="text-text-light text-xs leading-relaxed">
                        Ed. Praia Trade Center<br />
                        R. Fortunato Ramos, 245 - sala 1203<br />
                        Santa Lúcia, Vitória - ES
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-text-main text-sm mb-0.5">Horário de Atendimento</p>
                      <p className="text-text-light text-xs">Segunda a Sexta: 08:00 às 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contato & Footer */}
      <footer id="contato" className="bg-text-main text-surface pt-16 pb-12 md:pb-16 px-6 relative overflow-hidden">
        {/* Soft Footer Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 max-w-3xl h-32 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">

            {/* Branding & Social (Left, 6 cols) */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                <span className="font-heading font-bold text-2xl tracking-tight text-surface">
                  Karine Pimentel
                </span>
              </div>
              <p className="text-surface/70 leading-relaxed text-sm max-w-sm">
                Ortodontia de alta performance para o sorriso dos seus sonhos. Entre em contato e agende sua avaliação para iniciarmos sua transformação.
              </p>
              <div className="flex items-center gap-4 mt-2">
                <a href="https://www.instagram.com/drakarinepimentel" target="_blank" rel="noopener noreferrer" className="bg-surface/10 px-4 py-2.5 rounded-full text-primary hover:bg-primary hover:text-text-main transition-colors flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  <span className="font-medium text-sm">@drakarinepimentel</span>
                </a>
              </div>
            </div>

            {/* Contact Details (Right, 6 cols) */}
            <div className="flex flex-col gap-6">
              <h3 className="font-bold text-lg text-primary mb-2">Contatos</h3>
              <div className="flex flex-col gap-4 text-sm text-surface/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p>(27) 99771-8589</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <p className="leading-relaxed">
                    Ed. Praia Trade Center<br />
                    R. Fortunato Ramos, 245 - sala 1203<br />
                    Santa Lúcia, Vitória - ES<br />
                    29055-290
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-16 pt-8 border-t border-surface/10 text-center text-surface/60 text-xs">
            <p>© {new Date().getFullYear()} Dra. Karine Pimentel Ortodontia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5527997718589?text=Ol%C3%A1%20Dra.%20Karine%2C%20vim%20atrav%C3%A9s%20do%20site%20e%20gostaria%20de%20agendar%20uma%20consulta."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] active:scale-95 transition-all duration-300 z-[9999] flex items-center justify-center"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

    </>
  );
}
