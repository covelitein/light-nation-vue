<template>
  <div>
    <AppPreloader ref="preloader" />
    <NuxtLoadingIndicator />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppPreloader from '~/components/sections/AppLoader.vue'
const preloader = ref()

// Use NuxtApp hooks for page transitions
const nuxtApp = useNuxtApp()

nuxtApp.hook('page:start', () => {
  preloader.value?.show()
})

nuxtApp.hook('page:finish', () => {
  // Add a small delay for better UX
  setTimeout(() => {
    preloader.value?.hide()
  }, 500)
})

// Handle initial load
onMounted(() => {
  // Show preloader on initial load
  preloader.value?.show()
  
  // Hide when everything is ready
  nuxtApp.hook('app:mounted', () => {
    setTimeout(() => {
      preloader.value?.hide()
    }, 1000)
  })
})
</script>