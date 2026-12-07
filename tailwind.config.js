export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#000000",
        carbone: "#0A0A0C",
        carbonhigh: "#111114",
        surface: "#131315",
        surfacebright: "#39393B",
        amber: "#F59E0B",
        amberlight: "#FFC174",
        text: "#E5E1E4",
      },
      fontFamily: {
        heading: ["Hanken Grotesk", "sans-serif"],
        body: ["Geist", "sans-serif"],
      },
    },
  },
  plugins: [],
};