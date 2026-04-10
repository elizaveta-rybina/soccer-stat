export interface MatchTeam {
	id: number
	name: string
}

export interface MatchScoreTime {
	home: number | null
	away: number | null
}

export interface MatchScore {
	fullTime: MatchScoreTime
	halfTime: MatchScoreTime
	extraTime: MatchScoreTime
	penalties: MatchScoreTime
}

export interface Match {
	id: number
	utcDate: string
	status: string
	homeTeam: MatchTeam
	awayTeam: MatchTeam
	score: MatchScore
}

export interface MatchesResponse {
	count: number
	matches: Match[]
}
