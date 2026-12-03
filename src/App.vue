<template>
  <v-app>
    <v-app-bar flat>
      <v-app-bar-title>
        <router-link
          to="/"
          class="text-decoration-none text-high-emphasis"
        >
          Rocket Explorer
        </router-link>
      </v-app-bar-title>
    </v-app-bar>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
  //
</script>
