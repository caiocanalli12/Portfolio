/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        main: 'var(--bg-main)',
        elevation: 'var(--bg-elevation)',
      },
      textColor: {
        main: 'var(--text-main)',
        subtle: 'var(--text-subtle)',
      },
      borderColor: {
        subtle: 'var(--border-subtle)',
      },
      colors: {
        accent: 'var(--accent)',
      },
      fontFamily: {
        heading: ['"Work Sans"', 'sans-serif'],
        body: ['"Bitter"', 'serif'],
      }
    },
  },
  plugins: [],
}
