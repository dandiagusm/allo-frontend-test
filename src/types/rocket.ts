export interface LauncherConfigDto {
  id: number
  name: string
  full_name: string | null
  description: string | null
  image_url: string | null
  launch_cost: string | null
  maiden_flight: string | null
  manufacturer: {
    name: string
    country_code: string | null
  } | null
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface Rocket {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  costPerLaunch: number | null
  country: string | null
  firstFlight: string | null
  isLocal: boolean
}

export type NewRocketInput = Omit<Rocket, 'id' | 'isLocal'>

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'
