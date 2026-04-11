import { useLeagues } from '@/entities/league/api/hooks'
import { LeagueCard } from '@/entities/league/ui/LeagueCard'
import { SearchByText } from '@/features/search/SearchByText'
import { Alert, Col, Pagination, Row, Spin } from 'antd'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PAGE_SIZE = 12

export const LeaguesGrid = () => {
	const navigate = useNavigate()
	const { data, isLoading, isError } = useLeagues()
	const [searchQuery, setSearchQuery] = useState('')
	const [currentPage, setCurrentPage] = useState(1)

	const filteredLeagues = useMemo(() => {
		if (!data?.competitions) return []
		return data.competitions.filter(league =>
			league.name.toLowerCase().includes(searchQuery.toLowerCase())
		)
	}, [data, searchQuery])

	const paginatedLeagues = useMemo(() => {
		const startIndex = (currentPage - 1) * PAGE_SIZE
		return filteredLeagues.slice(startIndex, startIndex + PAGE_SIZE)
	}, [filteredLeagues, currentPage])

	const handleSearch = (value: string) => {
		setSearchQuery(value)
		setCurrentPage(1)
	}

	if (isLoading) return <Spin size='large' className='page-spin' />
	if (isError)
		return (
			<Alert
				title='Ошибка загрузки лиг. Проверьте токен API.'
				type='error'
				className='page-alert'
			/>
		)

	return (
		<div>
			<SearchByText
				value={searchQuery}
				onChange={handleSearch}
				placeholder='Поиск лиг...'
			/>

			<Row gutter={[24, 24]}>
				{paginatedLeagues.map(league => (
					<Col xs={24} sm={12} md={8} lg={6} key={league.id}>
						<LeagueCard
							league={league}
							onClick={() =>
								navigate(`/leagues/${league.id}`, {
									state: { entityName: league.name }
								})
							}
						/>
					</Col>
				))}
			</Row>

			{filteredLeagues.length > 0 && (
				<Pagination
					current={currentPage}
					total={filteredLeagues.length}
					pageSize={PAGE_SIZE}
					onChange={setCurrentPage}
					className='page-pagination'
					showSizeChanger={false}
				/>
			)}
		</div>
	)
}
