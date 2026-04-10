export interface Area {
	id: number
	name: string
}

export interface Competition {
	id: number
	name: string
	area: Area
	emblem: string
}

export interface CompetitionsResponse {
	count: number
	competitions: Competition[]
}
