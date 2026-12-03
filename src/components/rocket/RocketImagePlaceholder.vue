<template>
  <v-responsive
    :aspect-ratio="aspectRatio"
    class="bg-surface-variant"
  >
    <div class="d-flex flex-column align-center justify-center fill-height text-medium-emphasis">
      <v-icon
        icon="mdi-rocket-launch-outline"
        size="48"
      />
      <span class="text-caption mt-2">No image available</span>
    </div>
  </v-responsive>
</template>

<script lang="ts" setup>
  defineProps<{
    aspectRatio: number
  }>()
</script>
