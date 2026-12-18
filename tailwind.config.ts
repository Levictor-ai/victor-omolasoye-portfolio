import type { Config } from 'tailwindcss';

const helvetica = ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'];
const iosToken = (name: string) => `rgb(var(--ios-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: helvetica,
        display: helvetica,
        mono: helvetica,
        ios: helvetica,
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
        // Brand palette: ink #120D14, ember #FF4B1F, paper #FAFAFA.
        white: '#FAFAFA',
        surface: {
          DEFAULT: iosToken('surface'),
          light: iosToken('surface-raised'),
          lighter: iosToken('grouped'),
        },
        ios: {
          // Theme-aware tokens (dark / light values live in globals.css).
          blue: iosToken('blue'),
          bluePressed: iosToken('blue-pressed'),
          green: iosToken('green'),
          red: iosToken('red'),
          orange: iosToken('orange'),
          yellow: iosToken('yellow'),
          purple: iosToken('purple'),
          pink: iosToken('pink'),
          teal: iosToken('teal'),
          label: iosToken('label'),
          secondary: iosToken('secondary'),
          tertiary: iosToken('tertiary'),
          quaternary: iosToken('quaternary'),
          separator: 'rgb(var(--ios-separator) / 0.12)',
          'separator-strong': 'rgb(var(--ios-separator) / 0.24)',
          fill: 'rgb(var(--ios-fill) / 0.07)',
          'fill-strong': 'rgb(var(--ios-fill) / 0.14)',
          grouped: iosToken('grouped'),
          surface: iosToken('surface'),
          'surface-raised': iosToken('surface-raised'),
          page: iosToken('page'),
          'on-accent': iosToken('on-accent'),
          // Brand palette: ink #120D14, ember #FF4B1F, paper #FAFAFA.
          navy: iosToken('navy'),
          electric: iosToken('electric'),
          pale: iosToken('pale'),
          ink: iosToken('ink'),
          paper: iosToken('paper'),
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
        'ios': 'var(--shadow-ios)',
        'ios-lg': 'var(--shadow-ios-lg)',
        'ios-button': 'var(--shadow-ios-button)',
        'ios-soft': 'var(--shadow-ios-soft)',
        'ios-soft-lg': 'var(--shadow-ios-soft-lg)',
        'ios-button-soft': 'var(--shadow-ios-button-soft)',
      },
    },
  },
  plugins: [],
};

export default config;
