import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#F8B11E',
        'gold-deep': '#E09A0B',
        'gold-soft': '#FBD27E',
        'gold-wash': '#FCEFD2',
        ink: '#1A1613',
        'ink-soft': '#2B2620',
        'ink-700': '#443D34',
        paper: '#FBF8F2',
        cream: '#F3ECDF',
        sand: '#E7DBC6',
        wood: '#9C6A3E',
        'wood-soft': '#C29A6E',
        muted: '#6E655A',
        'muted-2': '#8B8174',
        line: 'rgba(26,22,19,0.13)',
        'line-soft': 'rgba(26,22,19,0.07)',
        'line-light': 'rgba(255,255,255,0.16)',
      },
      fontFamily: {
        display: "'Archivo', system-ui, sans-serif",
        body: "'Hanken Grotesk', system-ui, sans-serif",
      },
      maxWidth: {
        container: '1280px',
      },
      spacing: {
        gut: 'clamp(20px, 5vw, 64px)',
        sec: 'clamp(72px, 11vw, 160px)',
      },
      borderRadius: {
        none: '0px',
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '18px',
        full: '100px',
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '17px',
        'h-display': 'clamp(3.2rem, 8vw, 7.2rem)',
        h1: 'clamp(2.6rem, 5.5vw, 4.6rem)',
        h2: 'clamp(2.2rem, 4.4vw, 3.6rem)',
        h3: 'clamp(1.35rem, 2.2vw, 1.9rem)',
      },
      transitionTimingFunction: {
        'ease-custom': 'cubic-bezier(.22,.61,.36,1)',
      },
      boxShadow: {
        'chat-fab': '0 16px 38px -12px rgba(26,22,19,.5)',
        'chat-panel': '0 30px 70px -20px rgba(26,22,19,.55)',
        'nav-shadow': '0 24px 40px -24px rgba(26,22,19,.3)',
      },
    },
  },
  plugins: [],
}
export default config
