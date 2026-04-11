import { useTeams } from '@/entities/team/api/hooks'
import { TeamCard } from '@/entities/team/ui/TeamCard'
import { SearchByText } from '@/features/search/SearchByText'
import { Alert, Col, Pagination, Row, Spin } from 'antd'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PAGE_SIZE = 12

export const TeamsGrid = () => {
	const navigate = useNavigate()
	const { data, isLoading, isError } = useTeams()
	const [searchQuery, setSearchQuery] = useState('')
	const [currentPage, setCurrentPage] = useState(1)

	const filteredTeams = useMemo(() => {
		if (!data?.teams) return []
		return data.teams.filter(team =>
			team.name.toLowerCase().includes(searchQuery.toLowerCase())
		)
	}, [data, searchQuery])

	const paginatedTeams = useMemo(() => {
		const startIndex = (currentPage - 1) * PAGE_SIZE
		return filteredTeams.slice(startIndex, startIndex + PAGE_SIZE)
	}, [filteredTeams, currentPage])

	const handleSearch = (value: string) => {
		setSearchQuery(value)
		setCurrentPage(1)
	}

	if (isLoading) return <Spin size='large' className='page-spin' />
	if (isError)
		return (
			<Alert
				title='Ошибка загрузки команд.'
				type='error'
				className='page-alert'
			/>
		)

	return (
		<div>
			<SearchByText
				value={searchQuery}
				onChange={handleSearch}
				placeholder='Поиск команд...'
			/>

			<Row gutter={[24, 24]}>
				{paginatedTeams.map(team => (
					<Col xs={24} sm={12} md={8} lg={6} key={team.id}>
						<TeamCard
							team={team}
							onClick={() =>
								navigate(`/teams/${team.id}`, {
									state: { entityName: team.name }
								})
							}
						/>
					</Col>
				))}
			</Row>

			{filteredTeams.length > 0 && (
				<Pagination
					current={currentPage}
					total={filteredTeams.length}
					pageSize={PAGE_SIZE}
					onChange={setCurrentPage}
					className='page-pagination'
					showSizeChanger={false}
				/>
			)}
		</div>
	)
}
