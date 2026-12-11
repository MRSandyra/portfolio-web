/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  darkMode: 'class',
  theme: {
    colors: {
      transparent: 'transparent', current: 'currentColor',
      page: 'var(--bg)', surface: 'var(--surface)', ink: 'var(--ink)',
      body: 'var(--body)', muted: 'var(--muted)', accent: 'var(--accent)', line: 'var(--line)',
    },
    fontFamily: {
      display: ['Inter', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
      mono: ['Inter', 'sans-serif'],
    },
    extend: {
      maxWidth: { measure: '46ch', prose: '68ch' },
      borderRadius: { s: '2px', m: '2px', l: '2px' },
    },
  },
  plugins: [],
};
