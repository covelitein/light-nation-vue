<template>
  <section
    id="cta"
    class="relative min-h-[90vh] bg-cover bg-center bg-no-repeat flex items-center justify-center text-white text-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 md:py-24 mt-8 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.9),rgba(0,0,0,0.5)),url('~/assets/imgs/subBan.jpg')]"
  >
    <!-- Optional overlay for smoother contrast -->
    <div class="absolute inset-0 bg-black/40 md:bg-black/30"></div>

    <!-- Content -->
    <div class="relative z-10 max-w-3xl space-y-6 sm:space-y-8">
      <h4 class="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
        Subscribe to Ambience TV Today
      </h4>

      <p class="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed">
        We are committed to touching hearts and transforming lives across the
        globe — delivering inspirational messages, powerful teachings, and
        uplifting content that draw men into the Kingdom of God.
      </p>

      <div class="pt-6 sm:pt-8 flex justify-center">
        <router-link
          to="/offering"
          class="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-red-500 text-white text-sm sm:text-base font-medium hover:bg-red-600 transition-all group shadow-md"
        >
          Subscribe Now
          <ArrowRight class="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
</script>