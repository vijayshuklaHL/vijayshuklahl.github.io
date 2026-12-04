// The site's greys, teal and a few accents come from CSS variables (index.css), so one
// <html data-theme="light|dark"> attribute switches the whole palette. Dark keeps Tailwind's
// stock values; light remaps the same class names (e.g. zinc-950 = page background) to light ones.
const shades = (name, steps) =>
  Object.fromEntries(steps.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--white) / <alpha-value>)',
        zinc: shades('zinc', STEPS),
        teal: shades('teal', STEPS),
        emerald: { 300: 'rgb(var(--emerald-300) / <alpha-value>)' },
        red: { 400: 'rgb(var(--red-400) / <alpha-value>)' },
      },
      animation: {
        shine: "shine 1s",
      },
      keyframes: {
        shine: {
          "100%": { left: "125%" },
        },
      },
    },
  },
  plugins: [],
};
