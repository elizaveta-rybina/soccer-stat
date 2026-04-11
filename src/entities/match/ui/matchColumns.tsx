import dayjs from '@/shared/lib/dayjs'
import { getMatchStatus } from '@/shared/lib/statusMapper'
import type { ColumnsType } from 'antd/es/table'
import type { Match } from '../model/types'

const formatMatchScore = (match?: Match): string => {
	const score = match?.score

	if (!score || typeof score !== 'object') {
		return '-'
	}

	const fullTime = score.fullTime
	const extraTime = score.extraTime
	const penalties = score.penalties

	if (!fullTime || fullTime.home === null || fullTime.away === null) {
		return '-'
	}

	let formattedScore = `${fullTime.home} : ${fullTime.away}`

	if (extraTime && extraTime.home !== null && extraTime.away !== null) {
		formattedScore += ` (${extraTime.home}:${extraTime.away})`
	}

	if (penalties && penalties.home !== null && penalties.away !== null) {
		formattedScore += ` [${penalties.home}:${penalties.away}]`
	}

	return formattedScore
}

export const matchColumns: ColumnsType<Match> = [
	{
		title: 'Дата',
		dataIndex: 'utcDate',
		key: 'date',
		render: (date: string) => dayjs(date).format('DD.MM.YYYY')
	},
	{
		title: 'Время',
		dataIndex: 'utcDate',
		key: 'time',
		render: (date: string) => dayjs(date).format('HH:mm')
	},
	{
		title: 'Статус',
		dataIndex: 'status',
		key: 'status',
		render: (status: string) => getMatchStatus(status)
	},
	{
		title: 'Команда А',
		dataIndex: ['homeTeam', 'name'],
		key: 'homeTeam',
		align: 'right'
	},
	{
		title: '-',
		key: 'dash',
		render: () => '-',
		align: 'center',
		width: 40
	},
	{
		title: 'Команда В',
		dataIndex: ['awayTeam', 'name'],
		key: 'awayTeam',
		align: 'left'
	},
	{
		title: 'Счет',
		key: 'score',
		render: (_, record) => formatMatchScore(record)
	}
]
