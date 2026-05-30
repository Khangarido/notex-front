'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, BarChart3, Sparkles,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const nav = [
  { href: '/',            icon: LayoutDashboard, label: 'Хянах самбар' },
  { href: '/students',    icon: GraduationCap,   label: 'Оюутнууд'     },
  { href: '/teachers',    icon: Users,           label: 'Багш нар'     },
  { href: '/commissions', icon: BookOpen,        label: 'Комиссууд'    },
  { href: '/analytics',   icon: BarChart3,       label: 'Аналитик'     },
];

export default function Sidebar() {
  const path = usePathname();
  const isActive = (href: string) => href === '/' ? path === '/' : path.startsWith(href);

  return (
    <aside className="w-64 shrink-0 h-screen flex flex-col bg-surface border-r border-[var(--color-border)]
                      transition-colors duration-200">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-purple-600
                          flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-50 leading-tight">NoteX</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight">
              Хамгаалалтын аналитик
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
          Цэс
        </p>
        {nav.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href}
            className={isActive(href) ? 'sidebar-link-active' : 'sidebar-link'}>
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-[var(--color-border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500
                          flex items-center justify-center text-white text-xs font-bold shrink-0">
            МУ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">
              МУИС — МХТС
            </p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">
              Дипломын зөвлөл
            </p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
