'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  Search, 
  Leaf, 
  Beef, 
  Map, 
  CreditCard, 
  FlaskConical, 
  Cpu,
  Phone
} from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/', icon: Leaf },
  { name: 'Solos', href: '/solos', icon: Leaf },
  { name: 'Gado', href: '/gado', icon: Beef },
  { name: 'Fundiário', href: '/fundiario', icon: Map },
  { name: 'Crédito', href: '/credito', icon: CreditCard },
  { name: 'Ciências', href: '/ciencias', icon: FlaskConical },
  { name: 'Tech', href: '/tech', icon: Cpu },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <Leaf className="text-background-dark w-6 h-6" />
          </div>
          <Link href="/">
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Inhaúma <span className="text-primary">Agronegócios</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
              Inteligência do Campo
            </p>
          </Link>
        </div>

        <nav className="flex items-center gap-1 md:gap-4 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0 justify-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-primary'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all">
            <Search className="w-5 h-5" />
          </button>
          <button className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-background-dark transition-all">
            Contato
          </button>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-4 py-2 flex justify-around items-center">
      <Link href="/" className={`flex flex-col items-center gap-1 ${pathname === '/' ? 'text-primary' : 'text-slate-400'}`}>
        <Leaf className="w-6 h-6" />
        <span className="text-[10px] font-bold">Início</span>
      </Link>
      <Link href="/solos" className={`flex flex-col items-center gap-1 ${pathname === '/solos' ? 'text-primary' : 'text-slate-400'}`}>
        <Search className="w-6 h-6" />
        <span className="text-[10px] font-medium">Serviços</span>
      </Link>
      <Link href="/noticias" className={`flex flex-col items-center gap-1 ${pathname === '/noticias' ? 'text-primary' : 'text-slate-400'}`}>
        <FlaskConical className="w-6 h-6" />
        <span className="text-[10px] font-medium">Notícias</span>
      </Link>
      <Link href="/perfil" className={`flex flex-col items-center gap-1 ${pathname === '/perfil' ? 'text-primary' : 'text-slate-400'}`}>
        <Cpu className="w-6 h-6" />
        <span className="text-[10px] font-medium">Perfil</span>
      </Link>
    </div>
  );
}
