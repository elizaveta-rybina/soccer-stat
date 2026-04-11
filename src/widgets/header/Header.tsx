import { Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'

export const Header = () => {
	const location = useLocation()

	const selectedKey = location.pathname.includes('/teams') ? 'teams' : 'leagues'
	const menuItems = [
		{
			key: 'leagues',
			label: <Link to='/leagues'>Лиги</Link>
		},
		{
			key: 'teams',
			label: <Link to='/teams'>Команды</Link>
		}
	]

	return (
		<header className='header-content header-content--layout'>
			<div className='header-brand' aria-label='FIFA logo' />
			<Menu
				mode='horizontal'
				selectedKeys={[selectedKey]}
				items={menuItems}
				className='header-menu'
			/>
		</header>
	)
}
