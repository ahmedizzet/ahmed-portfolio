/** Build: npx tailwindcss@3.4.17 -i input.css -o assets/tailwind.css --minify */
module.exports = {
  darkMode: 'class',
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: { 950: '#181C14', 900: '#0A0C08', 850: '#0A0C08', 800: '#181C14' },
        signal: { 400: '#EEC278', 500: '#EEC278', 600: '#D4A95E', teal: '#EEC278' },
      },
    },
  },
};
