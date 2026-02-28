'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Sprout, 
  FlaskConical, 
  Map, 
  Layers,
  CheckCircle2
} from 'lucide-react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const soilServices = [
  { title: "Análise Química e Física", icon: FlaskConical },
  { title: "Recomendação de Adubação", icon: Sprout },
  { title: "Mapeamento de Fertilidade", icon: Map },
  { title: "Correção de Solo (Calagem)", icon: Layers },
];

export default function SolosPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-b from-primary/10 to-transparent">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-primary/20 p-6 rounded-full mb-6"
        >
          <Sprout className="text-primary w-16 h-16" />
        </motion.div>
        <div className="text-center max-w-2xl">
          <h2 className="text-slate-900 dark:text-slate-100 text-3xl md:text-4xl font-black leading-tight tracking-tight mb-4">
            Análise e Manejo de Solos
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            A saúde do solo é o alicerce fundamental para alcançar a máxima produtividade e garantir a sustentabilidade a longo prazo da sua lavoura. Transforme dados em colheitas recordes.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 py-12 max-w-4xl mx-auto w-full">
        <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold mb-8 flex items-center gap-2">
          <span className="w-1 h-6 bg-primary rounded-full" />
          Nossos Serviços
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {soilServices.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4"
            >
              <div className="bg-primary/10 p-3 rounded-lg">
                <service.icon className="text-primary w-6 h-6" />
              </div>
              <p className="text-slate-800 dark:text-slate-200 font-semibold leading-tight">
                {service.title}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
      <BottomNav />
    </main>
  );
}
