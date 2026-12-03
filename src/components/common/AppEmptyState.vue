<template>
  <v-empty-state
    :icon="icon"
    :title="title"
    :text="text"
  >
    <template
      v-if="$slots.actions"
      #actions
    >
      <slot name="actions" />
    </template>
  </v-empty-state>
</template>

<script lang="ts" setup>
  withDefaults(defineProps<{
    title: string
    text?: string
    icon?: string
  }>(), {
    text: undefined,
    icon: 'mdi-rocket-launch-outline',
  })
</script>
