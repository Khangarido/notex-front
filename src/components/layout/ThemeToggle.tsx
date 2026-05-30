'use client';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
  };

  if (!mounted) {
    return <div className="w-8 h-8 rounded-xl bg-muted border border-[var(--color-border)]" />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Гэрлэн горим руу шилжих' : 'Харанхуй горим руу шилжих'}
      className="w-8 h-8 rounded-xl bg-muted border border-[var(--color-border)]
                 flex items-center justify-center shrink-0
                 hover:bg-accent-light hover:border-accent-border
                 transition-all duration-200"
    >
      {dark
        ? <Sun  className="w-3.5 h-3.5 text-accent" />
        : <Moon className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
      }
    </button>
  );
}
