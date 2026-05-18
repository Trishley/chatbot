import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';

export default defineConfig(({ command }) => {
  return {
    plugins: [
      react(),
      // Only run obfuscation when building for production
      command === 'build'
        ? javascriptObfuscator({
            compact: true,
            // HIGHLY RECOMMENDED FOR VERCEL BUILD MACHINES:
            controlFlowFlattening: false, // Setting this to true causes massive memory spikes
            deadCodeInjection: false,     // Setting this to true bloats your bundle sizes
            globalAnonymizer: false,
            splitStrings: false,
            // Explicitly ignore everything inside node_modules
            excludes: ['**/node_modules/**'] 
          })
        : null,
    ].filter(Boolean),
    build: {
      sourcemap: false, // Prevents sourcemaps from exposing your source code in DevTools
    }
  };
});