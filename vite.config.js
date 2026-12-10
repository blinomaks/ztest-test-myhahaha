import { defineConfig } from 'vite';
import Inspect from 'vite-plugin-inspect';

export default defineConfig({
    base: '/ztest-test-myhahaha/',
    plugins: [Inspect()],
    server: {
        host: '127.0.0.1',
    },
});