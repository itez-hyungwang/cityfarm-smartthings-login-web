import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ command, mode }) => {
  process.env.VITE_MODE = mode;

  const isBuild = command === 'build';
  return {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        src: '/src',
      },
    },
    esbuild: {
      drop: isBuild ? ['console'] : undefined,
    },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE') {
            return;
          }
          warn(warning);
        },
      },
    },
    server: {
      port: 3000,
      host: true,
    },
    preview: {
      port: 3000,
      host: true,
    },
  };
});
