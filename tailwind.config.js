/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    screens: {
      sm: "480px", 
      md: "768px",
      lg: "1024px"
    },
    extend: {
      colors: {
        forestDark: "#1B211A",
        olive: "#628141",
        moss: "#798645",
        sage: "#8BAE66",
        darkOlive: "#626F47",

        cream: "#FEFAE0",
        softCream: "#F2EED7",
        sand: "#EBD5AB"
      },
      keyframes: {
        move: {
          "50%": { transform: "translateY(-1rem)" }
        }
      }
    },

    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem"
      }
    },

    fontFamily: {
      play: ["Playfair Display"],
      sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
    }
  },
  plugins: [],
};