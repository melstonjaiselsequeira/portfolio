/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#07080B',
        graphite: '#0E1016',
        slatecard: '#131620',
        ivory: '#F4F3EF',
        silver: '#9A9CA6',
        muted: '#646774',
        cobalt: '#3B82F6',
        violet: '#8B5CF6',
        ember: '#F97316',
      },
      fontFamily: {
        display: ['"Syne"', '"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(59, 130, 246, 0.08), transparent 60%)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'pulse-soft': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
