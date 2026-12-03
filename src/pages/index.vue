<template>
  <v-container class="py-8">
    <div class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
      <h1 class="text-h4">
        Rockets
      </h1>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        text="Add Rocket"
        @click="isFormOpen = true"
      />
    </div>

    <AppLoadingState
      v-if="store.isLoading"
      text="Loading rockets…"
    />

    <AppErrorState
      v-else-if="store.hasError && store.error"
      :message="store.error"
      @retry="store.retry()"
    />

    <AppEmptyState
      v-else-if="store.isLoaded && !allRockets.length"
      title="No rockets available"
      text="Add a rocket to get started."
    />

    <template v-else-if="store.isLoaded || allRockets.length">
      <RocketFilters
        v-model:search="search"
        v-model:country="country"
        v-model:sort-order="sortOrder"
        :countries="countries"
        class="mb-4"
      />

      <RocketGrid
        v-if="filteredRockets.length"
        :rockets="filteredRockets"
      />

      <AppEmptyState
        v-else
        icon="mdi-magnify"
        title="No rockets found"
        text="Try a different name or country."
      >
        <template
          v-if="hasActiveFilters"
          #actions
        >
          <v-btn
            text="Clear filters"
            @click="resetFilters"
          />
        </template>
      </AppEmptyState>
    </template>

    <RocketFormDialog
      v-model="isFormOpen"
      @submit="store.addRocket"
    />
  </v-container>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useRocketStore } from '@/stores/rocket'
  import { useRocketFilters } from '@/composables/useRocketFilters'

  const store = useRocketStore()
  const { allRockets } = storeToRefs(store)
  const { search, country, sortOrder, countries, hasActiveFilters, filteredRockets, resetFilters } = useRocketFilters(allRockets)

  const isFormOpen = ref(false)

  onMounted(() => {
    store.loadRockets()
  })
</script>
