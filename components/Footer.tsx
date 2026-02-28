'use client';

import React from 'react';
import { Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 py-12 px-4 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg">
            <Leaf className="text-background-dark w-5 h-5" />
          </div>
          <h5 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Inhaúma Agronegócios
          </h5>
        </div>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Inhaúma Agronegócios. Todos os direitos reservados.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">
            Instagram
          </a>
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
