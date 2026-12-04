import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  plugins: [react()],
  resolve: {
    preserveSymlinks: true,
  },
  css: {
    postcss: {
      plugins: [
        tailwindcss({
          content: ['./index.html', './src/**/*.{js,jsx}'],
          theme: {
            extend: {
              colors: {
                kerala: {
                  900: '#00382e',
                  800: '#004c3f',
                  700: '#0a6454',
                  100: '#e2e8c0',
                  50: '#f7f9ef',
                },
                gold: {
                  500: '#db995a',
                  600: '#c47f3f',
                },
              },
              fontFamily: {
                sans: ['"Plus Jakarta Sans"', '"Roboto Condensed"', 'system-ui', 'sans-serif'],
                display: ['"Roboto Condensed"', '"Plus Jakarta Sans"', 'sans-serif'],
              },
            },
          },
          plugins: [],
        }),
        autoprefixer(),
      ],
    },
  },
});
