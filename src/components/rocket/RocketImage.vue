<template>
  <v-img
    v-if="src"
    :src="src"
    :alt="alt"
    :aspect-ratio="aspectRatio"
    cover
  >
    <template #placeholder>
      <div class="d-flex align-center justify-center fill-height">
        <v-progress-circular indeterminate />
      </div>
    </template>
    <template #error>
      <RocketImagePlaceholder :aspect-ratio="aspectRatio" />
    </template>
  </v-img>
  <RocketImagePlaceholder
    v-else
    :aspect-ratio="aspectRatio"
  />
</template>

<script lang="ts" setup>
  withDefaults(defineProps<{
    src: string | null
    alt: string
    aspectRatio?: number
  }>(), {
    aspectRatio: 16 / 9,
  })
</script>
