import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // All resolved via CSS variables — dark mode just swaps :root overrides in .dark
        accent: {
          DEFAULT: 'var(--accent)',
          hover:   'var(--accent-hover)',
          light:   'var(--accent-light)',
          border:  'var(--accent-border)',
        },
        surface: 'var(--surface)',
        base:    'var(--base)',
        muted:   'var(--muted)',
        border:  'var(--color-border)',
      },
      boxShadow: {
        card:        '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover':'0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)',
        'card-lg':   '0 8px 24px rgba(99,102,241,0.08), 0 2px 8px rgba(0,0,0,0.05)',
        'dark-card': '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
      },
      borderRadius: {
        xl:   '12px',
        '2xl':'16px',
        '3xl':'20px',
      },
    },
  },
  plugins: [],
};

export default config;
