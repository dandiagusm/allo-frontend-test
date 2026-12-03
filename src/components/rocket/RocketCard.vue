<template>
  <v-card
    :to="`/rockets/${rocket.id}`"
    class="d-flex flex-column fill-height"
  >
    <RocketImage
      :src="rocket.imageUrl"
      :alt="name"
    />
    <v-card-item>
      <v-card-title>{{ name }}</v-card-title>
      <v-card-subtitle v-if="rocket.isLocal">
        Added locally
      </v-card-subtitle>
    </v-card-item>
    <v-card-text class="rocket-card__description">
      {{ displayRocketDescription(rocket) }}
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import { displayRocketDescription, displayRocketName } from '@/utils/rocketDisplay'
  import type { Rocket } from '@/types/rocket'

  const props = defineProps<{
    rocket: Rocket
  }>()

  const name = computed(() => displayRocketName(props.rocket))
</script>

<style scoped lang="scss">
.rocket-card__description {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
