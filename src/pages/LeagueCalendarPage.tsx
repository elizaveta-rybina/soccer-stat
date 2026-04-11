import { MatchesTable } from '@/widgets/matches/ui/MatchesTable'
import { useParams } from 'react-router-dom'

export const LeagueCalendarPage = () => {
	const { id } = useParams<{ id: string }>()

	if (!id) return null

	return (
		<div>
			<MatchesTable entityType='league' entityId={id} />
		</div>
	)
}
