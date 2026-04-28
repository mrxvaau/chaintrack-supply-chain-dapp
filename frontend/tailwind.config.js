export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        void: "#060816",
        ink: "#dbeafe",
        cyanGlow: "#22d3ee",
        violetGlow: "#8b5cf6",
        pinkGlow: "#ec4899"
      },
      boxShadow: {
        glow: "0 0 35px rgba(34, 211, 238, 0.28)",
        violet: "0 0 45px rgba(139, 92, 246, 0.34)"
      }
    }
  },
  plugins: []
};
