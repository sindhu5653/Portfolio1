/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 1.5s ease-in-out',
        'fade-in-down': 'fadeInDown 1.5s ease-in-out',
        'fade-in-up': 'fadeInUp 1.5s ease-in-out',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-fast': 'pulse 0.75s linear infinite',
        'zoom-in': 'zoomIn 1s ease-in-out',
        'shake': 'shake 0.5s ease-in-out',
        'slide-in-left': 'slideInLeft 1s ease-out',
        'slide-in-right': 'slideInRight 1s ease-out',
        'bounce-button': 'bounce 1s infinite',
        'glow': 'glow 2s ease-in-out infinite', // New glow effect
        'wiggle': 'wiggle 0.5s ease-in-out infinite', // New wiggle effect
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        fadeInDown: {
          '0%': { opacity: 0, transform: 'translateY(-20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        zoomIn: {
          '0%': { opacity: 0, transform: 'scale(0.9)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
        shake: {
          '0%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '50%': { transform: 'translateX(5px)' },
          '75%': { transform: 'translateX(-5px)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        bounceButton: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 10px #ffffff, 0 0 20px #ff00ff' },
          '50%': { textShadow: '0 0 20px #00ffff, 0 0 40px #ff00ff' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      colors: {
        customBlue: '#1DA1F2',
        customPurple: '#794BC4',
        customPink: '#F5348D',
        customGreen: '#34D399',
        customGray: '#2D3748',
        customOrange: '#FFA500',
        customRed: '#FF0000',
        customYellow: '#FFFF00',
        customTeal: '#64FFDA', // Added teal
        customBlack: '#101010', // Added deep black
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
        serif: ['Merriweather', 'serif'],
        display: ['Oswald', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      fontSize: {
        'xxs': '0.625rem', // Extra extra small
        'xxl': '1.75rem', // Extra extra large
        '4xl': '2.5rem', // Larger heading
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '36': '9rem',
        '42': '10.5rem', // Added extra-large spacing
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3rem', // Added larger border radius
      },
      boxShadow: {
        'custom-light': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'custom-dark': '0 4px 6px rgba(0, 0, 0, 0.6)',
        'custom-xl': '0 8px 12px rgba(0, 0, 0, 0.15)',
        'custom-button': '0 4px 8px rgba(0, 0, 0, 0.2)',
        'glow-effect': '0 0 15px rgba(255, 255, 255, 0.8)', // Glow effect
      },
      transitionDuration: {
        '250': '250ms',
        '750': '750ms', // Medium transition
      },
      gradientColorStops: {
        'blue-green': ['#1DA1F2', '#34D399'], // Blue to green gradient
        'pink-purple': ['#F5348D', '#794BC4'], // Pink to purple gradient
      },
    },
  },
  plugins: [],
};
