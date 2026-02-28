'use client';

import React from 'react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Cpu } from 'lucide-react';

export default function TechPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Cpu className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-4">AgroTech</h1>
        <p className="text-slate-600 max-w-md">
          Inovação e tecnologia de ponta para o campo. Monitoramento por satélite e análise de dados.
        </p>
      </div>
      <WhatsAppButton />
      <Footer />
      <BottomNav />
    </main>
  );
}
