import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { leaf: '#14583F', cream: '#FFFAEF', mango: '#FFBF38', tomato: '#B63824', ink: '#192E25' }, fontFamily: { sans: ['var(--font-body)', 'Arial', 'sans-serif'], heading: ['var(--font-heading)', 'Arial', 'sans-serif'] } } }, plugins: [] };
export default config;
