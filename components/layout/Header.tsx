'use client';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Header = () => {
  const pathname = usePathname();
  // Order: Home, Components (UI reference), Blog, Resume, Contact, About
  const links: Array<{ href: string; label: string }> = [
    { href: '/', label: 'Home' },
    { href: '/components', label: 'Components' },
    { href: '/blog', label: 'Blog' },
    { href: '/resume', label: 'Resume' },
    { href: '/contact', label: 'Contact' },
    { href: '/about', label: 'About' },
  ];

  return (
    <header className="w-full sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 dark:bg-slate-900/90 dark:supports-[backdrop-filter]:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center gap-6">
        <div className="flex items-center flex-1 min-w-0 gap-6">
          <Link
            href="/"
            className="flex items-center font-semibold text-lg tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap"
          >
            <span className="">Shopaholic</span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 text-sm font-medium"
            role="navigation"
          >
            {links.map(({ href, label }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={[
                    'px-3 py-1.5 rounded-md transition-colors duration-200',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/50 dark:focus-visible:ring-slate-400/50',
                    active
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800',
                  ].join(' ')}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
