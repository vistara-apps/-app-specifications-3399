/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(142, 71%, 45%)',
        border: 'hsl(217, 33%, 25%)',
        nftEpic: 'hsl(271, 81%, 56%)',
        nftRare: 'hsl(221, 83%, 53%)',
        primary: 'hsl(221, 83%, 53%)',
        success: 'hsl(142, 71%, 45%)',
        surface: 'hsl(217, 33%, 17%)',
        warning: 'hsl(38, 92%, 50%)',
        nftCommon: 'hsl(0, 0%, 60%)',
        textMuted: 'hsl(215, 20%, 65%)',
        nftLegendary: 'hsl(45, 93%, 47%)',
        surfaceHover: 'hsl(217, 33%, 22%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(222, 47%, 8%, 0.5)',
        'glow': '0 0 24px hsla(221, 83%, 53%, 0.3)',
        'cardHover': '0 12px 32px hsla(222, 47%, 8%, 0.7)',
      },
      animation: {
        'bounce-in': 'bounceIn 0.3s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px hsla(221, 83%, 53%, 0.3)' },
          '100%': { boxShadow: '0 0 40px hsla(221, 83%, 53%, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}