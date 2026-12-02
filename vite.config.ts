import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_FILES = [
  'config.js',
  'products.js',
  'google-sheets-products.js',
  'app.js',
  'manifest.json',
  'service-worker.js',
  'offline.html',
];

const STATIC_DIRS = ['assets', 'images'];

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      // Copies vanilla runtime scripts, PWA files, and static asset directories
      // directly into dist/ so both zero-build static hosting (and file://)
      // and Vite production builds serve identical files without a framework.
      {
        name: 'copy-vanilla-storefront-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          for (const file of STATIC_FILES) {
            const src = path.resolve(__dirname, file);
            const dest = path.resolve(distDir, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, dest);
            }
          }
          for (const dir of STATIC_DIRS) {
            const src = path.resolve(__dirname, dir);
            const dest = path.resolve(distDir, dir);
            if (fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
