'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <section className="px-6 py-10 mb-20 flex flex-col items-center">
      <a 
        href="https://wa.me/5500000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full max-w-sm flex items-center justify-center gap-3 bg-primary text-background-dark py-4 px-6 rounded-xl font-bold text-base shadow-lg hover:brightness-95 transition-all"
      >
        <MessageCircle className="w-6 h-6" />
        Falar com Especialista via WhatsApp
      </a>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Atendimento especializado em agronomia
      </p>
    </section>
  );
}
