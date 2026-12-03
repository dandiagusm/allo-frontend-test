import { ApiError, getJson } from '@/services/api'
import type { LauncherConfigDto, PaginatedResponse, Rocket } from '@/types/rocket'

const ROCKET_LIST_PARAMS = {
  manufacturer__name: 'SpaceX',
  mode: 'detailed',
  limit: '20',
}

function toNumberOrNull (value: string | null): number | null {
  const text = value?.toString().trim()
  if (!text) return null
  const parsed = Number(text)
  return Number.isFinite(parsed) ? parsed : null
}

function isLauncherConfig (value: unknown): value is LauncherConfigDto {
  return typeof value === 'object' && value !== null && 'id' in value && value.id !== null && value.id !== undefined
}

function unexpectedResponse (): ApiError {
  return new ApiError('The rocket API returned an unexpected response.')
}

function mapLauncherToRocket (dto: LauncherConfigDto): Rocket {
  return {
    id: String(dto.id),
    name: dto.full_name || dto.name || '',
    description: dto.description || null,
    imageUrl: dto.image_url || null,
    costPerLaunch: toNumberOrNull(dto.launch_cost),
    country: dto.manufacturer?.country_code || null,
    firstFlight: dto.maiden_flight || null,
    isLocal: false,
  }
}

export async function fetchRockets (): Promise<Rocket[]> {
  const data = await getJson<PaginatedResponse<unknown> | null>('/config/launcher/', ROCKET_LIST_PARAMS)
  if (!Array.isArray(data?.results)) throw unexpectedResponse()
  return data.results.filter(isLauncherConfig).map(mapLauncherToRocket)
}

export async function fetchRocketById (id: string): Promise<Rocket> {
  const data = await getJson<unknown>(`/config/launcher/${encodeURIComponent(id)}/`)
  if (!isLauncherConfig(data)) throw unexpectedResponse()
  return mapLauncherToRocket(data)
}
