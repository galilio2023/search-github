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
        chunkSizeWarningLimit: 800,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('three') || id.includes('@react-three')) {
                            return 'react-vendor';
                        }
                        if (id.includes('recharts')) {
                            return 'recharts-vendor';
                        }
                        if (id.includes('@apollo')) {
                            return 'apollo-vendor';
                        }
                        return 'vendor';
                    }
                },
            },
        },
    },
});
