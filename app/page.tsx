'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Map, 
  Banknote, 
  Cpu, 
  ChevronRight 
} from 'lucide-react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const phrases = [
  {
    text: "A regularização fundiária é a base para o ",
    highlight: "crédito rural",
    suffix: "."
  },
  {
    text: "O CAR atualizado ",
    highlight: "protege",
    suffix: " sua produção."
  }
];

const services = [
  {
    title: "Georreferenciamento",
    description: "Precisão técnica para delimitação e certificação de imóveis rurais nos órgãos competentes.",
    icon: Map
  },
  {
    title: "Crédito Estruturado",
    description: "Acesso às melhores linhas de financiamento com taxas competitivas para expansão.",
    icon: Banknote
  },
  {
    title: "AgroTech & IA",
    description: "Monitoramento por satélite e análise de dados para otimização da safra e solo.",
    icon: Cpu
  }
];

const stats = [
  { label: "Hectares Gerenciados", value: "120k+" },
  { label: "Clientes Ativos", value: "850+" },
  { label: "Crédito Liberado", value: "R$ 2B+" },
  { label: "Anos de Experiência", value: "15" }
];

export default function HomePage() {
  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-50">
          <Image
            src="https://picsum.photos/seed/agri/1920/1080"
            alt="Vast green soybean field at sunset"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="h-40 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentPhrase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                {phrases[currentPhrase].text}
                <span className="text-primary">{phrases[currentPhrase].highlight}</span>
                {phrases[currentPhrase].suffix}
              </motion.h2>
            </AnimatePresence>
          </div>
          
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="w-full md:w-auto bg-primary text-background-dark px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">
              Nossas Soluções
            </button>
            <button className="w-full md:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
              Agendar Consultoria
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Especialidades</h3>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">Soluções Completas</h2>
          </div>
          <a href="#" className="text-slate-500 hover:text-primary flex items-center gap-2 font-medium transition-colors">
            Ver tudo <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="group bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl hover:bg-primary/10 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
            >
              <div className="bg-primary/20 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="h-1 w-12 bg-primary rounded-full group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-background-dark text-white py-16 px-4 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx}>
              <p className="text-primary text-4xl font-bold mb-2">{stat.value}</p>
              <p className="text-slate-400 text-sm uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <BottomNav />
    </main>
  );
}
