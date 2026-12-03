<template>
  <v-container class="py-8">
    <v-btn
      to="/"
      variant="text"
      prepend-icon="mdi-arrow-left"
      text="Back to rockets"
      class="mb-6"
    />

    <AppLoadingState
      v-if="store.detailStatus === 'loading'"
      text="Loading rocket…"
    />

    <AppEmptyState
      v-else-if="store.isDetailNotFound"
      icon="mdi-rocket-outline"
      title="Rocket not found"
      text="This rocket doesn't exist or is no longer available."
    >
      <template #actions>
        <v-btn
          to="/"
          text="Back to rockets"
        />
      </template>
    </AppEmptyState>

    <AppErrorState
      v-else-if="store.detailStatus === 'error' && store.detailError"
      :message="store.detailError"
      @retry="load"
    />

    <v-row v-else-if="rocket">
      <v-col
        cols="12"
        md="5"
      >
        <v-card>
          <RocketImage
            :src="rocket.imageUrl"
            :alt="name"
            :aspect-ratio="4 / 3"
          />
        </v-card>
      </v-col>
      <v-col
        cols="12"
        md="7"
      >
        <h1 class="text-h4 mb-2">
          {{ name }}
        </h1>
        <v-chip
          v-if="rocket.isLocal"
          size="small"
          class="mb-4"
          text="Added locally"
        />
        <p class="text-body-1 mb-6">
          {{ displayRocketDescription(rocket) }}
        </p>
        <v-list
          lines="two"
          class="bg-transparent"
        >
          <v-list-item
            v-for="detail in details"
            :key="detail.label"
            :prepend-icon="detail.icon"
            :title="detail.value"
            :subtitle="detail.label"
          />
        </v-list>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
  import { computed, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useRocketStore } from '@/stores/rocket'
  import { formatCurrency } from '@/utils/formatCurrency'
  import { formatDate } from '@/utils/formatDate'
  import { displayRocketCountry, displayRocketDescription, displayRocketName } from '@/utils/rocketDisplay'

  const route = useRoute()
  const store = useRocketStore()

  const rocketId = computed(() => String(route.params.id))
  const rocket = computed(() => store.detailRocket)
  const name = computed(() => (rocket.value ? displayRocketName(rocket.value) : ''))

  const details = computed(() => {
    if (!rocket.value) return []
    return [
      { label: 'Cost per launch', value: formatCurrency(rocket.value.costPerLaunch), icon: 'mdi-cash' },
      { label: 'Country', value: displayRocketCountry(rocket.value), icon: 'mdi-flag-outline' },
      { label: 'First flight', value: formatDate(rocket.value.firstFlight), icon: 'mdi-calendar' },
    ]
  })

  function load () {
    store.loadRocketDetail(rocketId.value)
  }

  watch(rocketId, load, { immediate: true })
</script>
