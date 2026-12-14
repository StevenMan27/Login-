/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        mineral: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A'
        },
        petrol: {
          50: '#F0F7FA',
          100: '#DCECF4',
          500: '#1B6B93',
          600: '#155678',
          700: '#104460',
          900: '#0B2D40'
        },
        amberstone: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          600: '#B45309',
          700: '#92400E'
        }
      },
      boxShadow: {
        glass: '0 8px 32px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        'glass-hover': '0 14px 40px rgba(15, 23, 42, 0.09), 0 2px 6px rgba(15, 23, 42, 0.05)'
      }
    }
  },
  plugins: []
}
