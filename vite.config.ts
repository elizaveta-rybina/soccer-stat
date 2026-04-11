import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '')
	const apiBaseUrl = env.VITE_API_BASE_URL || 'https://api.football-data.org/v4'
	const parsedApiBaseUrl = new URL(apiBaseUrl)
	const apiOrigin = `${parsedApiBaseUrl.protocol}//${parsedApiBaseUrl.host}`
	const apiPrefix = parsedApiBaseUrl.pathname.replace(/\/$/, '')

	return {
		plugins: [react()],
		resolve: {
			alias: {
				'@': resolve(__dirname, 'src')
			}
		},
		server: {
			proxy: {
				'/api': {
					target: apiOrigin,
					changeOrigin: true,
					rewrite: path => path.replace(/^\/api/, apiPrefix)
				}
			}
		}
	}
})
