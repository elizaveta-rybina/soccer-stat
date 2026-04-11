import { router } from '@/app/router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import { RouterProvider } from 'react-router-dom'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: 1
		}
	}
})

export const App = () => {
	return (
		<QueryClientProvider client={queryClient}>
			<ConfigProvider
				locale={ruRU}
				theme={{
					token: {
						colorPrimary: '#116ACC',
						fontFamily: 'var(--font-primary)'
					}
				}}
			>
				<RouterProvider router={router} />
			</ConfigProvider>
		</QueryClientProvider>
	)
}

export default App
