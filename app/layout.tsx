import { Header } from '@/components/layout/Header';
import { ThemeProvider } from '@/context/ThemeProvider';
import { Rubik } from 'next/font/google';
import React from 'react';
import './globals.css';

export const metadata = {
  title: 'Shopaholic',
  description: 'A new Next.js App Router project',
};

const rubik = Rubik({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-rubik',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      className={`min-h-full ${rubik.variable}`}
    >
      {/* theme class toggled via provider */}
      <body className="min-h-screen bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
        {/* Prevent FOUC: set initial class synchronously */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const d=document.documentElement;const s=localStorage.getItem('theme');const m=window.matchMedia('(prefers-color-scheme: dark)').matches;const t=(s==='dark'||s==='light')?s:(m?'dark':'light');d.dataset.theme=t;if(t==='dark'){d.classList.add('dark')}else{d.classList.remove('dark')}}catch(e){}})();`,
          }}
        />
        <ThemeProvider>
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
