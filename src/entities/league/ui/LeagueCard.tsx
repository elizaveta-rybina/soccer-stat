import { Card, Typography } from 'antd'
import type { Competition } from '../model/types'

const { Title, Text } = Typography

const cardBodyStyle = { textAlign: 'center', padding: '0 16px 24px' } as const
const titleStyle = { margin: '0 0 4px', fontWeight: 500 } as const
const subtitleStyle = { fontSize: '12px' } as const

interface LeagueCardProps {
	league: Competition
	onClick: (id: number) => void
}

export const LeagueCard = ({ league, onClick }: LeagueCardProps) => {
	return (
		<Card
			hoverable
			onClick={() => onClick(league.id)}
			className='entity-card'
			styles={{ body: cardBodyStyle }}
		>
			<div className='card-image-wrapper'>
				<img alt={league.name} src={league.emblem} className='card-image' />
			</div>
			<Title level={5} style={titleStyle}>
				{league.name}
			</Title>
			<Text type='secondary' style={subtitleStyle}>
				{league.area.name}
			</Text>
		</Card>
	)
}
