import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' makes the build work on GitHub Pages (sub-path) and on any other host.
export default defineConfig({ base: './', plugins: [react()] });
