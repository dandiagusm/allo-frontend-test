import { computed, ref, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import type { Rocket } from '@/types/rocket'

export type SortOrder = 'asc' | 'desc'

export function useRocketFilters (source: MaybeRefOrGetter<Rocket[]>) {
  const search = ref<string | null>('')
  const country = ref<string | null>(null)
  const sortOrder = ref<SortOrder>('asc')

  const countries = computed(() => {
    const values = toValue(source)
      .map(rocket => rocket.country)
      .filter((value): value is string => !!value)
    return [...new Set(values)].sort()
  })

  const hasActiveFilters = computed(() => !!search.value?.trim() || !!country.value)

  const filteredRockets = computed(() => {
    const query = search.value?.trim().toLowerCase() ?? ''
    const direction = sortOrder.value === 'asc' ? 1 : -1

    return toValue(source)
      .filter(rocket => !query || rocket.name.toLowerCase().includes(query))
      .filter(rocket => !country.value || rocket.country === country.value)
      .sort((a, b) => direction * a.name.localeCompare(b.name))
  })

  function resetFilters () {
    search.value = ''
    country.value = null
  }

  return { search, country, sortOrder, countries, hasActiveFilters, filteredRockets, resetFilters }
}
