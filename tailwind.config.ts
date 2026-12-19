import type { Config } from 'tailwindcss';

const primary = [
  'var(--font-varela)',
  '"Varela Round"',
  'ui-sans-serif',
  'system-ui',
  'sans-serif',
];

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: primary,
        display: primary,
        mono: primary,
        ios: primary,
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.08', fontWeight: '700', letterSpacing: '-0.006em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.005em' }],
        'display-md': ['3rem', { lineHeight: '1.15', fontWeight: '700', letterSpacing: '0em' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.25', fontWeight: '600', letterSpacing: '0em' }],
        'heading-md': ['1.5rem', { lineHeight: '1.35', fontWeight: '500', letterSpacing: '0.005em' }],
        'heading-sm': ['1.25rem', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.005em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0.011em' }],
        'body-md': ['1rem', { lineHeight: '1.6', letterSpacing: '0.019em' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55', letterSpacing: '0.018em' }],
        'label-lg': ['0.875rem', { lineHeight: '1.45', fontWeight: '500', letterSpacing: '0.007em' }],
        'label-sm': ['0.75rem', { lineHeight: '1.45', fontWeight: '500', letterSpacing: '0.042em' }],
      },
      letterSpacing: {
        tighter: '-0.018em',
        tight: '-0.01em',
        normal: '0em',
        wide: '0.02em',
        wider: '0.04em',
      },
      colors: {
        surface: {
          DEFAULT: '#F8F9FA',
          light: '#FFFFFF',
          lighter: '#F1F3F5',
        },
        ios: {
          blue: '#314CB6',
          bluePressed: '#293F94',
          green: '#34C759',
          red: '#FF3B30',
          orange: '#FF9500',
          yellow: '#FFCC00',
          purple: '#AF52DE',
          pink: '#FF2D55',
          teal: '#5AC8FA',
          label: '#1C1C1E',
          secondary: '#3C3C43',
          tertiary: '#8E8E93',
          quaternary: '#C7C7CC',
          separator: 'rgba(60, 60, 67, 0.12)',
          'separator-strong': 'rgba(60, 60, 67, 0.24)',
          fill: 'rgba(120, 120, 128, 0.12)',
          'fill-strong': 'rgba(120, 120, 128, 0.2)',
          grouped: '#F2F2F7',
          surface: '#FFFFFF',
          // New palette
          navy: '#0B1B3F',
          electric: '#2F5BFF',
          pale: '#E8EEFF',
          ink: '#101828',
          paper: '#FFFFFF',
        },
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        'ios-sm': '10px',
        'ios': '14px',
        'ios-lg': '18px',
        'ios-xl': '22px',
        'ios-2xl': '28px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        'elevation-1': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'elevation-2': '0 4px 6px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.03)',
        'elevation-3': '0 10px 20px rgba(0,0,0,0.06), 0 3px 6px rgba(0,0,0,0.03)',
        'elevation-4': '0 16px 32px rgba(0,0,0,0.08), 0 6px 12px rgba(0,0,0,0.05)',
        'ios': '0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 32px -20px rgba(0, 0, 0, 0.25)',
        'ios-lg': '0 2px 4px rgba(0, 0, 0, 0.04), 0 24px 56px -28px rgba(0, 0, 0, 0.32)',
        'ios-button': '0 1px 2px rgba(0, 0, 0, 0.08), 0 6px 16px -6px rgba(49, 76, 182, 0.45)',
        'ios-soft': '0 1px 2px rgba(0, 0, 0, 0.03), 0 16px 38px -26px rgba(0, 0, 0, 0.16)',
        'ios-soft-lg': '0 2px 4px rgba(0, 0, 0, 0.03), 0 28px 64px -36px rgba(0, 0, 0, 0.18)',
        'ios-button-soft': '0 1px 2px rgba(0, 0, 0, 0.05), 0 8px 20px -10px rgba(49, 76, 182, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
