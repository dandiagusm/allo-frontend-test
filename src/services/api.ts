const API_BASE_URL = 'https://lldev.thespacedevs.com/2.2.0'
const REQUEST_TIMEOUT_MS = 15_000

export class ApiError extends Error {
  constructor (message: string, readonly status?: number) {
    super(message)
    this.name = 'ApiError'
  }
}

function buildUrl (path: string, params: Record<string, string>): URL {
  const url = new URL(`${API_BASE_URL}${path}`)
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
  return url
}

function toHttpErrorMessage (status: number): string {
  if (status === 404) return 'The requested resource was not found.'
  if (status === 429) return 'Too many requests to the rocket API. Please wait a moment and try again.'
  return `The rocket API responded with an error (${status}).`
}

export async function getJson<T> (path: string, params: Record<string, string> = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(buildUrl(path, params), {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError'
    throw new ApiError(timedOut
      ? 'The request timed out. Please try again.'
      : 'Unable to reach the server. Check your connection and try again.')
  }

  if (!response.ok) {
    throw new ApiError(toHttpErrorMessage(response.status), response.status)
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError('The rocket API returned an invalid response.')
  }
}
