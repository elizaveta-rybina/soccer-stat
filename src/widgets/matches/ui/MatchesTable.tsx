import { useLeagueMatches, useTeamMatches } from '@/entities/match/api/hooks'
import { matchColumns } from '@/entities/match/ui/matchColumns'
import { FilterByDate } from '@/features/filter/FilterByDate'
import { Alert, Breadcrumb, Spin, Table } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface MatchesTableProps {
	entityType: 'league' | 'team'
	entityId: string
	entityName?: string
}

export const MatchesTable = ({
	entityType,
	entityId,
	entityName
}: MatchesTableProps) => {
	const [filters, setFilters] = useState<{
		dateFrom?: string
		dateTo?: string
	}>({})

	const hookToUse = entityType === 'league' ? useLeagueMatches : useTeamMatches
	const { data, isLoading, isError } = hookToUse(entityId, filters)
	const fallbackEntityName =
		entityType === 'league' ? `Лига #${entityId}` : `Команда #${entityId}`

	const breadcrumbItems = [
		{
			title: (
				<Link to={`/${entityType}s`}>
					{entityType === 'league' ? 'Лиги' : 'Команды'}
				</Link>
			)
		},
		{ title: entityName || fallbackEntityName }
	]

	return (
		<div className='table-shell'>
			<Breadcrumb items={breadcrumbItems} className='page-breadcrumb' />

			<div className='page-section'>
				<FilterByDate onChange={setFilters} />
			</div>

			{isError && (
				<Alert
					title='Ошибка загрузки матчей или превышен лимит API.'
					type='error'
					className='page-alert'
				/>
			)}

			<Table
				columns={matchColumns}
				dataSource={data?.matches || []}
				rowKey='id'
				className='table-shell__table'
				loading={{ indicator: <Spin size='large' />, spinning: isLoading }}
				pagination={{
					pageSize: 15,
					showSizeChanger: false,
					placement: ['bottomCenter']
				}}
				locale={{ emptyText: 'Нет матчей за выбранный период' }}
			/>
		</div>
	)
}
