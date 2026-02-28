'use client';

import React from 'react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Beef } from 'lucide-react';

export default function GadoPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Beef className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-4">Manejo de Gado</h1>
        <p className="text-slate-600 max-w-md">
          Soluções inteligentes para pecuária de corte e leite. Em breve, novos recursos de monitoramento.
        </p>
      </div>
      <WhatsAppButton />
      <Footer />
      <BottomNav />
    </main>
  );
}
