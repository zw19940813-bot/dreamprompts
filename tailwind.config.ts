import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: { ink: '#15231d', blue: '#246347', soft: '#f4f7f4', muted: '#4d5c54' },
      fontFamily: { serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'] },
      boxShadow: { lift: '0 24px 70px rgba(10,10,10,.08)' },
    },
  },
  plugins: [],
}
export default config
