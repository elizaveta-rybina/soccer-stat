import { Card, Typography } from 'antd'
import type { Team } from '../model/types'

const { Title, Text } = Typography

const cardBodyStyle = { textAlign: 'center', padding: '0 16px 24px' } as const
const titleStyle = { margin: '0', fontWeight: 500 } as const

interface TeamCardProps {
	team: Team
	onClick: (id: number) => void
}

export const TeamCard = ({ team, onClick }: TeamCardProps) => {
	return (
		<Card
			hoverable
			onClick={() => onClick(team.id)}
			className='entity-card'
			styles={{ body: cardBodyStyle }}
		>
			<div className='card-image-wrapper'>
				{team.crest ? (
					<img alt={team.name} src={team.crest} className='card-image' />
				) : (
					<Text type='secondary'>Нет логотипа</Text>
				)}
			</div>
			<Title level={5} style={titleStyle}>
				{team.name}
			</Title>
		</Card>
	)
}
