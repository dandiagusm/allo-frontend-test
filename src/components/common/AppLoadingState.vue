<template>
  <div class="d-flex flex-column align-center ga-3 py-12">
    <v-progress-circular
      indeterminate
      color="primary"
    />
    <span class="text-medium-emphasis">{{ text }}</span>
  </div>
</template>

<script lang="ts" setup>
  defineProps<{
    text: string
  }>()
</script>
