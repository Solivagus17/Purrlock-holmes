/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scaleY(1) translateY(0px)' },
          '50%': { transform: 'scaleY(1.025) translateY(-2px)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.08)' },
        },
        wobble: {
          '0%, 100%': { transform: 'rotate(0deg) translateX(0px)' },
          '25%': { transform: 'rotate(-2.5deg) translateX(-3px)' },
          '75%': { transform: 'rotate(2.5deg) translateX(3px)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0px) rotate(0deg)' },
          '20%': { transform: 'translateX(-6px) rotate(-3deg)' },
          '40%': { transform: 'translateX(6px) rotate(3deg)' },
          '60%': { transform: 'translateX(-4px) rotate(-2deg)' },
          '80%': { transform: 'translateX(4px) rotate(2deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.75' },
          '70%': { transform: 'scale(1.25)', opacity: '0' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
      },
      animation: {
        breathe: 'breathe 3.6s ease-in-out infinite',
        blink: 'blink 4.5s ease-in-out infinite',
        wobble: 'wobble 1.4s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 1.6s ease-in-out infinite',
        shake: 'shake 0.55s ease-in-out 2',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
      },
    },
  },
  plugins: [],
};
