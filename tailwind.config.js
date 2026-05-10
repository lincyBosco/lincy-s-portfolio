/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Poppins'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        void: "#050508",
        surface: "#0d0d14",
        panel: "#13131e",
        border: "#1e1e2e",
        accent: "#7c6af7",
        "accent-light": "#a89df9",
        "accent-glow": "#7c6af730",
        rose: "#f472b6",
        cyan: "#22d3ee",
        gold: "#fbbf24",
      },
      backgroundImage: {
        "mesh-gradient": "radial-gradient(at 27% 37%, hsla(215,98%,61%,0.08) 0, transparent 50%), radial-gradient(at 97% 21%, hsla(273,98%,72%,0.1) 0, transparent 50%), radial-gradient(at 52% 99%, hsla(302,98%,64%,0.06) 0, transparent 50%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
}
