'use client';

import React from 'react';
import { Navbar, BottomNav } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Map } from 'lucide-react';

export default function FundiarioPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Map className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-4">Regularização Fundiária</h1>
        <p className="text-slate-600 max-w-md">
          Georreferenciamento, CAR e certificação de imóveis rurais com precisão técnica.
        </p>
      </div>
      <WhatsAppButton />
      <Footer />
      <BottomNav />
    </main>
  );
}
