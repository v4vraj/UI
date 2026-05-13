import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#f5f5f5',
        foreground: '#1a1a1a',
        primary: '#16a085',
        primary_light: '#1abc9c',
        secondary: '#34495e',
        accent: '#e74c3c',
      },
    },
  },
  plugins: [],
}

export default config
