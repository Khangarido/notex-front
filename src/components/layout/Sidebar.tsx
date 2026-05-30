'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  BarChart3,
  Sparkles,
} from 'lucide-react';

const nav = [
  { href: '/',             icon: LayoutDashboard, label: 'Dashboard'   },
  { href: '/students',     icon: GraduationCap,   label: 'Students'    },
  { href: '/teachers',     icon: Users,           label: 'Teachers'    },
  { href: '/commissions',  icon: BookOpen,        label: 'Commissions' },
  { href: '/analytics',    icon: BarChart3,       label: 'Analytics'   },
];

export default function Sidebar() {
  const path = usePathname();

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href);

  return (
    <aside className="w-64 shrink-0 h-screen flex flex-col bg-surface border-r border-border">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-purple-600
                          flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 leading-tight">NoteX</p>
            <p className="text-[10px] text-gray-400 leading-tight">Defense Analytics</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Menu
        </p>
        {nav.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={isActive(href) ? 'sidebar-link-active' : 'sidebar-link'}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500
                          flex items-center justify-center text-white text-xs font-bold">
            NU
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gray-700 truncate">NUM — SEAS</p>
            <p className="text-[10px] text-gray-400 truncate">Diploma Board</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
