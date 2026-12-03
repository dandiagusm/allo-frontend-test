import type { Rocket } from '@/types/rocket'

export function displayRocketName (rocket: Rocket): string {
  return rocket.name.trim() || 'Unknown Rocket'
}

export function displayRocketDescription (rocket: Rocket): string {
  return rocket.description?.trim() || 'No description available'
}

export function displayRocketCountry (rocket: Rocket): string {
  return rocket.country?.trim() || 'Unknown'
}
