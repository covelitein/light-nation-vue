<template>
  <button
    ref="buttonRef"
    class="relative overflow-hidden rounded-lg transition-transform duration-200 active:scale-95 focus:outline-none"
    @click="createRipple"
  >
    <span class="relative z-10 flex items-center justify-center gap-4 px-7 py-1">
      <slot />
    </span>

    <!-- Ripple span -->
    <span
      v-for="(ripple, index) in ripples"
      :key="index"
      class="absolute rounded-full bg-white/40 transform scale-0 animate-ripple"
      :style="{
        top: ripple.y + 'px',
        left: ripple.x + 'px',
        width: ripple.size + 'px',
        height: ripple.size + 'px',
      }"
    ></span>
  </button>
</template>

<script setup lang="ts">
import { ref } from "vue";

const ripples = ref<{ x: number; y: number; size: number }[]>([]);
const buttonRef = ref<HTMLButtonElement | null>(null);

function createRipple(event: MouseEvent) {
  const button = buttonRef.value;
  if (!button) return;

  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;

  ripples.value.push({ x, y, size });

  // remove ripple after animation
  setTimeout(() => {
    ripples.value.shift();
  }, 600);
}
</script>

<style scoped>
@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

.animate-ripple {
  animation: ripple 0.6s ease-out;
}
</style>