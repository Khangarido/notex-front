import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';

export const metadata: Metadata = {
  title: 'NoteX — Дипломын хамгаалалтын самбар',
  description: 'Дипломын хамгаалалтын дүн, аналитик',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" suppressHydrationWarning>
      <head>
        {/* Anti-flicker: apply saved/preferred theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            var t = localStorage.getItem('theme');
            var pd = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (t === 'dark' || (!t && pd)) document.documentElement.classList.add('dark');
          } catch(e) {}
        ` }} />
      </head>
      <body className="bg-base min-h-screen">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
