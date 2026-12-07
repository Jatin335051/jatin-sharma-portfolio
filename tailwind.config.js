/** @type {import('tailwindcss').Config} */
// The redesigned site is styled with plain CSS variables in src/index.css.
// Tailwind is only used for its CSS reset (preflight).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: { preflight: true },
  theme: { extend: {} },
  plugins: [],
}
