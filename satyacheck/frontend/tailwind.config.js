/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Once UI Neutral Matrix
        'once-bg':        '#F8FAFC',
        'once-surface':   '#FFFFFF',
        'once-surface-hover': '#F1F5F9',
        'once-muted':     '#F1F5F9',
        'once-border':    '#E2E8F0',
        'once-border-strong': '#CBD5E1',
        'once-text':      '#0F172A',
        'once-text-muted':'#475569',
        'once-text-light':'#64748B',

        // National Identity Accents
        'gov-navy':       '#0B2545',
        'gov-navy-light': '#133E72',
        'gov-navy-dark':  '#07192E',
        'gov-saffron':    '#FF671F',
        'gov-saffron-dark':'#D9530F',
        'gov-green':      '#046A38',
        'gov-green-dark': '#03542B',
        'gov-card':       '#FFFFFF',
        'gov-bg':         '#F8FAFC',
        'gov-text':       '#0F172A',
        'gov-gold':       '#D97706',
        'gov-slate':      '#64748B',
        'gov-muted':      '#64748B',
        'gov-crimson':    '#DC2626',

        // Semantic Aliases
        primary:          '#FF671F',
        'primary-hover':  '#D9530F',
        secondary:        '#0B2545',
        'secondary-hover':'#133E72',
        background:       '#F8FAFC',
        surface:          '#FFFFFF',
        text:             '#0F172A',
        card:             '#FFFFFF',
        border:           '#E2E8F0',

        // Status Accents
        accent:           '#DC2626',
        safe:             '#046A38',
        warn:             '#D97706',
        info:             '#0284C7',
        purple:           '#7C3AED',
        muted:            '#64748B',
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif:   ['Cinzel', 'Merriweather', 'serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        'once-sm': '6px',
        'once':    '10px',
        'once-lg': '16px',
        'once-xl': '24px',
        'pill':    '9999px',
      },
      boxShadow: {
        'once-sm':    '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'once':       '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.02)',
        'once-md':    '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -2px rgba(0, 0, 0, 0.02)',
        'once-lg':    '0 10px 15px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -4px rgba(0, 0, 0, 0.02)',
        'once-glass': '0 8px 32px 0 rgba(11, 37, 69, 0.06)',
        'once-glow':  '0 0 20px -5px rgba(255, 103, 31, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in':    'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up':   'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
