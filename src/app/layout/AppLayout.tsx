import { Header } from '@/widgets/header/Header'
import { Outlet } from 'react-router-dom'

export const AppLayout = () => {
	return (
		<div className='container' style={{ paddingBottom: '40px' }}>
			<Header />
			<main>
				<Outlet />
			</main>
		</div>
	)
}
