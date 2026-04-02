import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        minify: 'esbuild',
        rollupOptions: {
            input: {
                sidepanel: 'src/sidepanel.html',
                content: 'src/content.ts',
                background: 'src/background.ts',
            },
            output: {
                entryFileNames: '[name].js',
                chunkFileNames: '[name].js',
                assetFileNames: '[name].[ext]',
            },
        },
        outDir: 'dist',
    },
    resolve: {
        alias: {
            '@': '/src',
        },
    },
});
