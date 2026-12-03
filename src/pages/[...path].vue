<template>
  <v-container class="py-8">
    <AppEmptyState
      icon="mdi-map-marker-question-outline"
      title="Page not found"
      text="The page you are looking for doesn't exist."
    >
      <template #actions>
        <v-btn
          to="/"
          text="Back to rockets"
        />
      </template>
    </AppEmptyState>
  </v-container>
</template>
