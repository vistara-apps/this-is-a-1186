/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 95%)',
        accent: 'hsl(20 80% 60%)',
        border: 'hsl(220 50% 85%)',
        danger: 'hsl(0 70% 50%)',
        primary: 'hsl(220 50% 50%)',
        success: 'hsl(140 60% 40%)',
        surface: 'hsl(220 20% 98%)',
        warning: 'hsl(40 80% 50%)',
        'text-primary': 'hsl(220 50% 15%)',
        'text-secondary': 'hsl(220 50% 35%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 50%, 15%, 0.08)',
        'medium': '0 8px 24px hsla(220, 50%, 15%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}