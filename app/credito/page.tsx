'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Tractor, 
  Sprout, 
  Factory, 
  Tag,
  CheckCircle2
} from 'lucide-react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const creditLines = [
  { title: "Custeio", description: "Recursos para o ciclo produtivo da sua safra.", icon: Sprout },
  { title: "Investimento", description: "Máquinas, equipamentos e infraestrutura.", icon: Tractor },
  { title: "Comercialização", description: "Apoio para venda e armazenagem da produção.", icon: Tag },
  { title: "Industrialização", description: "Agregue valor ao seu produto final.", icon: Factory },
];

const steps = [
  { title: "Consultoria Inicial", description: "Analisamos sua necessidade específica e perfil produtivo." },
  { title: "Análise de Crédito", description: "Processo ágil de verificação de documentos e viabilidade." },
  { title: "Aprovação", description: "Definição das melhores taxas e prazos para seu negócio." },
  { title: "Desembolso", description: "Crédito na conta para começar sua transformação rural." },
];

export default function CreditoPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="px-6 pt-16 pb-12 text-center bg-gradient-to-b from-primary/5 to-transparent">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/20 mb-6">
          <Tractor className="text-primary w-10 h-10" />
        </div>
        <h1 className="text-slate-900 dark:text-slate-100 tracking-tight text-3xl md:text-5xl font-extrabold leading-tight mb-4">
          Crédito Rural Facilitado
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Impulsione sua produção com as melhores linhas de financiamento personalizadas para o agronegócio moderno.
        </p>
      </section>

      {/* Credit Lines Grid */}
      <section className="px-6 py-12 max-w-5xl mx-auto w-full">
        <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold mb-8">Linhas de Crédito</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creditLines.map((line, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col gap-4">
              <line.icon className="text-primary w-8 h-8" />
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-lg">{line.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{line.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="px-6 py-16 bg-slate-50 dark:bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-slate-900 dark:text-slate-100 text-2xl font-bold mb-12">Como funciona</h3>
          <div className="space-y-12 relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-primary/20" />
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-6 relative z-10">
                <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/40">
                  <span className="text-sm font-bold">{idx + 1}</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">{step.title}</h4>
                  <p className="text-slate-500 mt-1 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
      <BottomNav />
    </main>
  );
}
