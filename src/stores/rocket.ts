import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { ApiError } from '@/services/api'
import { fetchRocketById, fetchRockets } from '@/services/rocketService'
import type { NewRocketInput, RequestStatus, Rocket } from '@/types/rocket'

const LOCAL_ID_PREFIX = 'local-'

let localIdCounter = 0

function toErrorMessage (err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

export const useRocketStore = defineStore('rocket', () => {
  const rockets = ref<Rocket[]>([])
  const localRockets = ref<Rocket[]>([])
  const status = ref<RequestStatus>('idle')
  const error = ref<string | null>(null)

  const detailRocket = ref<Rocket | null>(null)
  const detailStatus = ref<RequestStatus>('idle')
  const detailError = ref<string | null>(null)
  const isDetailNotFound = ref(false)
  let pendingDetailId: string | null = null

  const isLoading = computed(() => status.value === 'loading')
  const hasError = computed(() => status.value === 'error')
  const isLoaded = computed(() => status.value === 'success')
  const allRockets = computed(() => [...localRockets.value, ...rockets.value])

  async function loadRockets ({ force = false } = {}) {
    if (isLoading.value) return
    if (isLoaded.value && !force) return

    status.value = 'loading'
    error.value = null
    try {
      rockets.value = await fetchRockets()
      status.value = 'success'
    } catch (err) {
      error.value = toErrorMessage(err, 'Something went wrong while loading rockets.')
      status.value = 'error'
    }
  }

  function retry () {
    return loadRockets({ force: true })
  }

  function getRocketById (id: string): Rocket | undefined {
    return allRockets.value.find(rocket => rocket.id === id)
  }

  function addRocket (input: NewRocketInput): Rocket {
    const rocket: Rocket = {
      ...input,
      id: `${LOCAL_ID_PREFIX}${Date.now()}-${++localIdCounter}`,
      isLocal: true,
    }
    localRockets.value.unshift(rocket)
    return rocket
  }

  function setDetailNotFound () {
    detailRocket.value = null
    isDetailNotFound.value = true
    detailStatus.value = 'error'
  }

  async function loadRocketDetail (id: string) {
    pendingDetailId = id
    detailError.value = null
    isDetailNotFound.value = false

    const existing = getRocketById(id)
    if (existing) {
      detailRocket.value = existing
      detailStatus.value = 'success'
      return
    }

    if (!/^\d+$/.test(id)) {
      setDetailNotFound()
      return
    }

    detailRocket.value = null
    detailStatus.value = 'loading'
    try {
      const rocket = await fetchRocketById(id)
      if (pendingDetailId !== id) return
      detailRocket.value = rocket
      detailStatus.value = 'success'
    } catch (err) {
      if (pendingDetailId !== id) return
      if (err instanceof ApiError && err.status === 404) {
        setDetailNotFound()
        return
      }
      detailError.value = toErrorMessage(err, 'Something went wrong while loading the rocket.')
      detailStatus.value = 'error'
    }
  }

  return {
    rockets,
    localRockets,
    allRockets,
    status,
    error,
    isLoading,
    hasError,
    isLoaded,
    detailRocket,
    detailStatus,
    detailError,
    isDetailNotFound,
    loadRockets,
    retry,
    getRocketById,
    addRocket,
    loadRocketDetail,
  }
})
