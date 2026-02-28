'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Dna, 
  Brain, 
  Microscope,
  FlaskConical,
  Sprout
} from 'lucide-react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const innovationCards = [
  {
    title: "Biotecnologia",
    description: "Melhoramento genético e bioinsumos para resistência a pragas.",
    icon: Dna
  },
  {
    title: "Fitossanidade",
    description: "Diagnóstico preciso e monitoramento de saúde vegetal em tempo real.",
    icon: Microscope
  },
  {
    title: "Manejo Integrado",
    description: "Sistemas que equilibram controle biológico e práticas agronômicas.",
    icon: Sprout
  }
];

export default function CienciasPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      <div className="max-w-4xl mx-auto w-full p-6 pb-24">
        <section className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-slate-900 dark:text-slate-100">
            Ciências Agrárias e Inovação
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mb-8" />
          
          <div className="rounded-2xl overflow-hidden mb-8 relative h-64 bg-slate-200">
            <Image 
              src="https://picsum.photos/seed/science/1200/800"
              alt="Campo experimental de agronomia"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
              <p className="text-white font-semibold text-lg">Laboratório a céu aberto</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-slate-100">
            Pesquisa e Desenvolvimento para o Campo
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-6">
            Nossa abordagem integra ciência do solo avançada, rotação de culturas inteligente e tecnologias sustentáveis para maximizar a produtividade respeitando o ecossistema local. Focamos em soluções regenerativas que preservam a biodiversidade.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 mb-12">
          {innovationCards.map((card, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ x: 5 }}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 flex gap-6 items-start shadow-sm hover:shadow-md transition-all"
            >
              <div className="bg-primary/10 p-4 rounded-xl text-primary shrink-0">
                <card.icon className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-slate-900 dark:text-slate-100">{card.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        <WhatsAppButton />
      </div>

      <Footer />
      <BottomNav />
    </main>
  );
}
