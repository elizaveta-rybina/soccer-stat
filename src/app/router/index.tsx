import { LeagueCalendarPage } from '@/pages/LeagueCalendarPage'
import { LeaguesPage } from '@/pages/LeaguesPage'
import { TeamCalendarPage } from '@/pages/TeamCalendarPage'
import { TeamsPage } from '@/pages/TeamsPage'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '../layout/AppLayout'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <AppLayout />,
		children: [
			{
				index: true,
				element: <Navigate to='/leagues' replace />
			},
			{
				path: 'leagues',
				element: <LeaguesPage />
			},
			{
				path: 'leagues/:id',
				element: <LeagueCalendarPage />
			},
			{
				path: 'teams',
				element: <TeamsPage />
			},
			{
				path: 'teams/:id',
				element: <TeamCalendarPage />
			}
		]
	}
])
