export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
  colors: {
    bg: "#05070D",          // deep space black
    surface: "#0B0F1A",     // glass dark
    neon: "#00F5D4",        // cyan neon
    neonPink: "#FF2E88",    // pink glow accent
    neonBlue: "#3B82F6",    // electric blue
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
}

  },
  plugins: [],
};
