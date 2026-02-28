import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AgroAssistant } from '@/components/AgroAssistant';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Inhaúma Agronegócios | Inteligência do Campo',
  description: 'Soluções completas em solos, crédito rural e tecnologia agrícola.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`}>
      <body suppressHydrationWarning className="bg-[#f6f8f6] dark:bg-[#102210] font-sans antialiased">
        {/* Fixed Green Stripes for Desktop */}
        <div className="fixed left-0 top-0 w-[50px] h-full bg-[#2bee2b] z-50 hidden lg:block" />
        <div className="fixed right-0 top-0 w-[50px] h-full bg-[#2bee2b] z-50 hidden lg:block" />
        
        <div className="lg:mx-[50px] min-h-screen flex flex-col bg-white dark:bg-slate-900 shadow-xl relative">
          {children}
          <AgroAssistant />
        </div>
      </body>
    </html>
  );
}
