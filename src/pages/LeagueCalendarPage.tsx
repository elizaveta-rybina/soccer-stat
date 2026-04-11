import { MatchesTable } from '@/widgets/matches/ui/MatchesTable'
import { useLocation, useParams } from 'react-router-dom'

type CalendarLocationState = {
	entityName?: string
}

export const LeagueCalendarPage = () => {
	const { id } = useParams<{ id: string }>()
	const location = useLocation()
	const entityName = (location.state as CalendarLocationState | null)
		?.entityName

	if (!id) return null

	return (
		<div>
			<MatchesTable entityType='league' entityId={id} entityName={entityName} />
		</div>
	)
}
