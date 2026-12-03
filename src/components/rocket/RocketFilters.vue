<template>
  <v-row dense>
    <v-col
      cols="12"
      md="6"
    >
      <v-text-field
        v-model="search"
        label="Search by name"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="comfortable"
        hide-details
        clearable
      />
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="3"
    >
      <v-select
        v-model="country"
        :items="countries"
        label="Country"
        variant="outlined"
        density="comfortable"
        hide-details
        clearable
      />
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="3"
    >
      <v-select
        v-model="sortOrder"
        :items="sortOptions"
        label="Sort"
        variant="outlined"
        density="comfortable"
        hide-details
      />
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
  import type { SortOrder } from '@/composables/useRocketFilters'

  defineProps<{
    countries: string[]
  }>()

  const search = defineModel<string | null>('search', { required: true })
  const country = defineModel<string | null>('country', { required: true })
  const sortOrder = defineModel<SortOrder>('sortOrder', { required: true })

  const sortOptions: { title: string, value: SortOrder }[] = [
    { title: 'Name (A–Z)', value: 'asc' },
    { title: 'Name (Z–A)', value: 'desc' },
  ]
</script>
