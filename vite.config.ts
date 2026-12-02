import path from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 어느 경로에 올려도 다시 빌드하지 않도록 상대 경로로 빌드한다.
export default defineConfig({
	base: './',
	plugins: [react(), tailwindcss()],
	resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
	server: { port: 5190, host: '127.0.0.1' },
});
