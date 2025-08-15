'use client';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';

export const Header = () => {
  return (
    <header className="w-full sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 dark:bg-slate-900/90 dark:supports-[backdrop-filter]:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center font-semibold text-lg tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="text-uppercase">Shopaholic</span>
        </Link>
        <nav aria-label="Global" className="flex items-center gap-2">
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};
