import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 3000,
        strictPort: true,
        allowedHosts: true,
        hmr: {
            clientPort: 443,
            protocol: 'wss',
        },
        watch: {
            usePolling: true,
        },
    },
    preview: {
        host: '0.0.0.0',
        port: 3000,
    },
    build: {
        chunkSizeWarningLimit: 700,
        rollupOptions: {
            output: {
                manualChunks: function (id) {
                    if (!id.includes('node_modules'))
                        return undefined;
                    if (id.includes('recharts') || id.includes('d3-'))
                        return 'vendor-charts';
                    if (id.includes('framer-motion'))
                        return 'vendor-motion';
                    if (id.includes('react-router'))
                        return 'vendor-router';
                    if (id.includes('@tanstack'))
                        return 'vendor-query';
                    if (id.includes('zod') || id.includes('react-hook-form') || id.includes('@hookform')) {
                        return 'vendor-forms';
                    }
                    if (id.includes('lucide-react'))
                        return 'vendor-icons';
                    if (id.includes('react/') ||
                        id.includes('react-dom') ||
                        id.includes('scheduler') ||
                        id.includes('/react@')) {
                        return 'vendor-react';
                    }
                    return 'vendor';
                },
            },
        },
    },
});
