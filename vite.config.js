import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        proxy: {
            '/api/openweathermap': {
                target: 'https://api.openweathermap.org/data/2.5',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/openweathermap/, ''),
            },
            '/api/nominatim': {
                target: 'https://nominatim.openstreetmap.org',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/nominatim/, ''),
            }
        }
    }
})
