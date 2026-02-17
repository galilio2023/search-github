import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        // Setting limit to 800kb as a reasonable threshold for Three.js projects
        chunkSizeWarningLimit: 800,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    // Move all node_modules into a vendor chunk,
                    // but split the heavy hitters specifically
                    if (id.includes('node_modules')) {
                        if (id.includes('three')) {
                            return 'three-vendor';
                        }
                        if (id.includes('@apollo')) {
                            return 'apollo-vendor';
                        }
                        if (id.includes('recharts')) {
                            return 'recharts-vendor';
                        }
                        if (id.includes('gsap')) {
                            return 'animation-vendor';
                        }
                        // Fallback for other small dependencies
                        return 'vendor';
                    }
                },
            },
        },
    },
});