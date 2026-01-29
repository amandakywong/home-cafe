/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cafe: {
          brown: "#EA723D",
          cream: "#fcfaee",
          beige: "#FCE5BA",
          "dark-brown": "#663526",
        },
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        dmserif: ['"DM Serif Display"', 'serif'],
      },
      backgroundImage: {
        rabbit: "url('/img/rabbitbackground.jpg')",
        cloudLayer: "url('/img/cloudlayer.png')",
      },
      keyframes: {
        cloudPan: {
          "0%": { "background-position-x": "0" },
          "100%": { "background-position-x": "1000px" }, // adjust to image width
        },
        sparkRise: {
          '0%': { opacity: '0', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(-6px)' }, // move up 6px
          '100%': { opacity: '0', transform: 'translateY(-12px)' }, // move slightly higher
        },
      },
      animation: {
        cloudPan: "cloudPan 60s linear infinite",
        sparkRise: 'sparkRise 0.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
