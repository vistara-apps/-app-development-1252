/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 96.1%)',
        card: 'hsl(0 0% 100%)',
        ring: 'hsl(215 28% 17.7%)',
        input: 'hsl(210 40% 96.1%)',
        muted: 'hsl(210 40% 96.1%)',
        accent: 'hsl(28 90% 58.8%)',
        border: 'hsl(210 40% 96.1%)',
        popover: 'hsl(0 0% 100%)',
        primary: 'hsl(220 89.8% 43.1%)',
        surface: 'hsl(210 40% 99%)',
        secondary: 'hsl(210 86% 53.7%)',
        foreground: 'hsl(220 89.8% 43.1%)',
        destructive: 'hsl(354 70.3% 52.2%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
        '2xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 2%, 18%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}