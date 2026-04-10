import axios from 'axios'

const token = import.meta.env.VITE_API_TOKEN
const baseURL = import.meta.env.VITE_API_BASE_URL

const missingEnvVars = [
	!baseURL ? 'VITE_API_BASE_URL' : null,
	!token ? 'VITE_API_TOKEN' : null
].filter(Boolean)

export const apiConfigError =
	missingEnvVars.length > 0
		? `Missing environment variables: ${missingEnvVars.join(', ')}`
		: null

export const hasApiConfig = apiConfigError === null

const headers: Record<string, string> = {}

if (token) {
	headers['X-Auth-Token'] = token
}

export const apiClient = axios.create({
	baseURL: baseURL ?? '',
	timeout: 10000,
	headers
})
