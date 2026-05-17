module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        input: '0 0 0 1px rgba(0,0,0,0.05)',
      },
      animation: {
        rippling: 'rippling var(--duration) ease-out',
      },
      keyframes: {
        rippling: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};
