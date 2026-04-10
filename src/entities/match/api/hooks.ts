import {
	apiClient,
	apiConfigError,
	hasApiConfig
} from '@/shared/api/axios.instance'
import { QUERY_KEYS } from '@/shared/api/query.constants'
import { useQuery } from '@tanstack/react-query'
import type { MatchesResponse } from '../model/types'

interface MatchFilters {
	dateFrom?: string
	dateTo?: string
}

const normalizeFilters = (filters?: MatchFilters): MatchFilters | undefined => {
	return filters?.dateFrom && filters?.dateTo ? filters : undefined
}

interface CreateMatchesQueryParams {
	entityId: string | undefined
	queryKey: string
	filters?: MatchFilters
	buildPath: (id: string) => string
}

const createMatchesQuery = ({
	entityId,
	queryKey,
	filters,
	buildPath
}: CreateMatchesQueryParams) => {
	const params = normalizeFilters(filters)
	const dateFrom = params?.dateFrom ?? null
	const dateTo = params?.dateTo ?? null

	return {
		queryKey: [queryKey, entityId, dateFrom, dateTo],
		queryFn: async () => {
			if (!entityId) {
				throw new Error('Entity id is required to load matches')
			}

			if (!hasApiConfig) {
				throw new Error(apiConfigError ?? 'API is not configured')
			}

			const { data } = await apiClient.get<MatchesResponse>(
				buildPath(entityId),
				{
					params
				}
			)

			return data
		},
		enabled: Boolean(entityId) && hasApiConfig
	}
}

export const useLeagueMatches = (
	leagueId: string | undefined,
	filters?: MatchFilters
) => {
	return useQuery(
		createMatchesQuery({
			entityId: leagueId,
			queryKey: QUERY_KEYS.LEAGUE_MATCHES,
			filters,
			buildPath: id => `/competitions/${id}/matches`
		})
	)
}

export const useTeamMatches = (
	teamId: string | undefined,
	filters?: MatchFilters
) => {
	return useQuery(
		createMatchesQuery({
			entityId: teamId,
			queryKey: QUERY_KEYS.TEAM_MATCHES,
			filters,
			buildPath: id => `/teams/${id}/matches`
		})
	)
}
