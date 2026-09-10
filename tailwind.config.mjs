/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        board: {
          50: '#ffffff',
          100: '#fbfcfd',
          150: '#f8fafc',
          200: '#f1f5f9',
          300: '#e2e8f0',
          400: '#cbd5e1',
          500: '#94a3b8',
          tray: '#e5e7eb',
        },
        marker: {
          black: '#18181b', // authentic charcoal dry-erase marker
          dark: '#0f172a',
          blue: '#1d4ed8',  // bold dry-erase blue
          blueLight: '#3b82f6',
          red: '#dc2626',   // vivid dry-erase red
          redLight: '#ef4444',
          green: '#15803d', // rich dry-erase green
          greenLight: '#22c55e',
          purple: '#7c3aed',// secondary marker purple
          purpleLight: '#a855f7',
          amber: '#d97706', // warm accent amber
          orange: '#ea580c',
        },
        postit: {
          yellow: '#fef9c3',
          yellowBorder: '#fde047',
          cyan: '#e0f2fe',
          cyanBorder: '#7dd3fc',
          green: '#dcfce7',
          greenBorder: '#86efac',
          pink: '#fce7f3',
          pinkBorder: '#f472b6',
          orange: '#ffedd5',
          orangeBorder: '#fdba74',
        },
      },
      fontFamily: {
        display: ['"Kalam"', 'cursive', 'sans-serif'],
        sans: ['"Patrick Hand"', 'cursive', '-apple-system', 'sans-serif'],
        hand: ['"Caveat"', 'cursive', 'sans-serif'],
        mono: ['"Fira Code"', '"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'sketch': '2px 3px 0px 0px rgba(24, 24, 27, 0.9)',
        'sketch-lg': '3px 5px 0px 0px rgba(24, 24, 27, 0.9)',
        'sketch-blue': '3px 4px 0px 0px #1d4ed8',
        'sketch-red': '3px 4px 0px 0px #dc2626',
        'sketch-green': '3px 4px 0px 0px #15803d',
        'sticky': '3px 4px 10px rgba(0, 0, 0, 0.08), 1px 2px 2px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'wiggle-slow': 'wiggle 3s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-0.5deg)' },
          '50%': { transform: 'rotate(0.5deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.85', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
};
