import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    'react',
    'react-dom',
    'react-hook-form',
    'zod',
    '@hookform/resolvers',
    '@radix-ui/react-checkbox',
    '@radix-ui/react-select',
    '@radix-ui/react-slider',
    '@radix-ui/react-popover',
    'cmdk',
    'react-day-picker',
    'date-fns',
    'lucide-react',
    'tailwind-merge',
    'clsx',
  ],
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
