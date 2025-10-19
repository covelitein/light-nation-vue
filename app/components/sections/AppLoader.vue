<template>
  <div
    :aria-hidden="!visible"
    class="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0b0b0b] transition-opacity duration-500 ease-out"
    :class="visible ? 'opacity-100' : 'opacity-0 pointer-events-none'"
  >
    <div class="flex flex-col items-center gap-4">
      <img
        src="https://www.thelightnationchurch.com/_next/image?url=%2Fauth%2Flight-nation.png&w=1920&q=75&dpl=dpl_DfTJ5uZg6eeHhBCBhnYyvEKDRpyE"
        alt="light nation"
        class="h-20 object-contain animate-pulse"
      />
      <div class="text-white font-semibold text-lg tracking-tight">
        loading...
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const visible = ref(false)

// Expose show/hide methods
const show = () => {
  visible.value = true
}

const hide = () => {
  visible.value = false
}

// Expose methods to parent
defineExpose({
  show,
  hide
})
</script>