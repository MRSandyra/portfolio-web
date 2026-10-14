/** @type {import('tailwindcss').Config} */

/* Tide - the neutral ramp, tinted toward the blues so greys never read as a
   second, colder family sitting beside the brand. */
const tide = {
  50: '#F5FAFD',
  100: '#E6F3FA',
  200: '#D2E8F2',
  300: '#A9CFE2',
  400: '#7FA8BE',
  500: '#4A6478',
  600: '#39566E',
  700: '#24406B',
  800: '#13294B',
  900: '#0A1433',
  950: '#04081C',
};

/* The brief's five colours, kept at their exact values. */
const brand = {
  twilight: '#03045e',  // Deep Twilight
  teal: '#0077b6',      // Bright Teal Blue
  surf: '#00b4d8',      // Turquoise Surf
  frost: '#90e0ef',     // Frosted Blue
  cyan: '#caf0f8',      // Light Cyan
};

/* Accent ramp built around Bright Teal Blue, with darker steps added so the
   accent can carry TEXT at 4.5:1 - the brief's own value only clears it on
   pure white. */
const accent = {
  50: '#caf0f8',
  100: '#A5E4F4',
  200: '#90e0ef',
  300: '#4FC9E4',
  400: '#00b4d8',
  500: '#0094BE',
  600: '#0077b6',
  700: '#0066A0',
  800: '#005C8A',
  900: '#03045e',
};

/* Semantic - reserved meaning, never reused as a chart series colour. */
const semantic = {
  good: '#0E9F6E',
  'good-text': '#046A3B',
  warning: '#B06A00',
  critical: '#B3261E',
};

/* Chart series - drawn from the brand family and separated by LIGHTNESS rather
   than hue, so they stay distinguishable under colour-vision deficiency and in
   greyscale print. Every series also carries a direct label. */
const series = {
  1: '#0077b6',
  2: '#03045e',
  3: '#4A6478',
  '1-dark': '#00b4d8',
  '2-dark': '#90e0ef',
  '3-dark': '#7FA8BE',
};

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        tide,
        brand,
        accent,
        ...semantic,
        series,
        /* Back-compat aliases so any stray class from the previous palette
           still resolves to the new neutral instead of silently vanishing. */
        navy: tide,
        ash: tide,
        ferro: accent,
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      /* Modular scale, ratio ~1.22. 2xl / 5xl / 6xl / 7xl are the steps the old
         scale was missing, which is why 36px jumped straight to 72px. */
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.6' }],
        base: ['1rem', { lineHeight: '1.65' }],
        lg: ['1.125rem', { lineHeight: '1.65' }],
        xl: ['1.25rem', { lineHeight: '1.5' }],
        '2xl': ['1.5rem', { lineHeight: '1.3' }],
        '3xl': ['1.875rem', { lineHeight: '1.2' }],
        '4xl': ['2.25rem', { lineHeight: '1.12' }],
        '5xl': ['2.75rem', { lineHeight: '1.08' }],
        '6xl': ['3.375rem', { lineHeight: '1.06' }],
        '7xl': ['4.125rem', { lineHeight: '1.04' }],
        '8xl': ['5rem', { lineHeight: '1' }],
      },
      /* Fluid display sizes - these never overflow at 320px. */
      spacing: {
        'section-sm': '4rem',
        section: '6rem',
        'section-lg': '8.5rem',
      },
      borderRadius: {
        s: '6px',
        m: '12px',
        l: '20px',
      },
      boxShadow: {
        /* Tinted warm, matching the surface hue - never pure black. */
        low: '0 1px 2px rgb(28 20 14 / 0.08)',
        mid: '0 4px 14px -4px rgb(28 20 14 / 0.14)',
        high: '0 12px 34px -12px rgb(28 20 14 / 0.22)',
      },
      transitionTimingFunction: {
        settle: 'cubic-bezier(.16,1,.3,1)',
        io: 'cubic-bezier(.65,0,.35,1)',
      },
      transitionDuration: {
        tap: '120ms',
        ui: '200ms',
        slow: '320ms',
        reveal: '560ms',
      },
      maxWidth: {
        measure: '46ch',
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
