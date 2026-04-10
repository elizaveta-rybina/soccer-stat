import {
	apiClient,
	apiConfigError,
	hasApiConfig
} from '@/shared/api/axios.instance'
import { CACHE_TIME, QUERY_KEYS } from '@/shared/api/query.constants'
import { useQuery } from '@tanstack/react-query'
import type { CompetitionsResponse } from '../model/types'

export const useLeagues = () => {
	return useQuery({
		queryKey: [QUERY_KEYS.LEAGUES],
		queryFn: async () => {
			if (!hasApiConfig) {
				throw new Error(apiConfigError ?? 'API is not configured')
			}

			const { data } =
				await apiClient.get<CompetitionsResponse>('/competitions')
			return data
		},
		staleTime: CACHE_TIME.ONE_HOUR,
		enabled: hasApiConfig
	})
}
