export const knownMatchStatuses = [
	'TIMED',
	'SCHEDULED',
	'LIVE',
	'IN_PLAY',
	'PAUSED',
	'FINISHED',
	'POSTPONED',
	'SUSPENDED',
	'CANCELED'
] as const

export type MatchStatus = (typeof knownMatchStatuses)[number]

export const matchStatusMap: Record<MatchStatus, string> = {
	TIMED: 'По расписанию',
	SCHEDULED: 'Запланирован',
	LIVE: 'В прямом эфире',
	IN_PLAY: 'В игре',
	PAUSED: 'Пауза',
	FINISHED: 'Завершен',
	POSTPONED: 'Отложен',
	SUSPENDED: 'Приостановлен',
	CANCELED: 'Отменен'
}

const knownMatchStatusSet = new Set<string>(knownMatchStatuses)

export const isKnownMatchStatus = (status: string): status is MatchStatus => {
	return knownMatchStatusSet.has(status)
}

export const parseMatchStatus = (status: string): MatchStatus | null => {
	if (isKnownMatchStatus(status)) {
		return status
	}

	return null
}

export const getMatchStatus = (status: string): string => {
	const parsedStatus = parseMatchStatus(status)

	if (parsedStatus) {
		return matchStatusMap[parsedStatus]
	}

	return status
}
