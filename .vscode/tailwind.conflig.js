/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html"], // scan all html files in root
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
     Georgia:[" Georgia", "Times New Roman","Times", "serif"],
   Franklin:["Libre Franklin", "sans-serif"],
   Lavishly: ["Lavishly Yours", "cursive"],
      },
    },
  },
  plugins: [],
};
plugins: [
  require('@tailwindcss/aspect-ratio'),
]