/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#05070D",          // deep space black
        surface: "#0B0F1A",     // glass dark
        neon: "#00F5D4",        // cyan neon
        neonPink: "#FF2E88",    // pink glow accent
        neonBlue: "#3B82F6",     // electric blue
        text: "#E6F1FF",
        border: "#1F2937",
      },

      boxShadow: {
        neon: "0 0 20px rgba(0,245,212,0.35)",
        neonPink: "0 0 25px rgba(255,46,136,0.35)",
      },

      backgroundImage: {
        "neon-gradient":
          "linear-gradient(135deg, #00F5D4, #3B82F6, #FF2E88)",
      },

      fontFamily: {
        heading: ["Orbitron", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },

      keyframes: {
        pulseNeon: {
          "0%,100%": { opacity: 0.7 },
          "50%": { opacity: 1 },
        },
        textGradient: {
          "0%,100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },

      animation: {
        pulseNeon: "pulseNeon 2s ease-in-out infinite",
        textGradient: "textGradient 4s ease-in-out infinite",
        spinSlow: "spinSlow 12s linear infinite",
      },

      dropShadow: {
        neon: "0 0 18px rgba(0,245,212,0.6)",
        neonPink: "0 0 20px rgba(255,46,136,0.6)",
      },
    },
  },
  plugins: [],
};