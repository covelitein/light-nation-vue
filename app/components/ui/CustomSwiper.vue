<template>
  <div class="relative w-full" :class="className">
    <!-- Header & Controls -->
    <div class="flex items-center justify-between mb-10 w-full">
      <div class="text-white sm:text-3xl font-bold">UPCOMING PROGRAMS</div>

      <div class="flex items-center gap-3">
        <button
          ref="prevRef"
          class="p-2 rounded-full cursor-pointer bg-white/10 hover:bg-red-500 hover:text-white transition-colors"
        >
          <ChevronLeft class="w-5 h-5" />
        </button>
        <button
          ref="nextRef"
          class="p-2 rounded-full cursor-pointer bg-white/10 hover:bg-red-500 hover:text-white transition-colors"
        >
          <ChevronRight class="w-5 h-5" />
        </button>
      </div>

      <!-- Pagination -->
      <div class="swiper-pagination !w-auto !text-red-500 absolute -bottom-[30rem]"></div>
    </div>

    <!-- Swiper -->
    <Swiper
      :modules="modules"
      :slides-per-view="slidesPerView"
      :space-between="spaceBetween"
      :loop="true"
      :autoplay="{
        delay: 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }"
      :pagination="{
        el: '.swiper-pagination',
        clickable: true,
        bulletClass: 'swiper-pagination-bullet !bg-red-500',
        bulletActiveClass: '!bg-red-600'
      }"
      :navigation="{
        prevEl: prevRef,
        nextEl: nextRef
      }"
      :breakpoints="{
        320: { slidesPerView: 1, spaceBetween: 12 },
        640: { slidesPerView: 2, spaceBetween: 16 },
        1024: { slidesPerView: slidesPerView, spaceBetween: spaceBetween }
      }"
      class="!overflow-visible"
      @before-init="onBeforeInit"
    >
      <slot />
    </Swiper>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Swiper } from "swiper/vue";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import type { Swiper as SwiperType } from "swiper";

interface Props {
  slidesPerView?: number;
  spaceBetween?: number;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {
  slidesPerView: 3,
  spaceBetween: 24,
  className: "",
});

const prevRef = ref<HTMLElement | null>(null);
const nextRef = ref<HTMLElement | null>(null);
const modules = [Navigation, Pagination, Autoplay];

const onBeforeInit = (swiper: SwiperType) => {
  // This mimics the React version's onBeforeInit
  if (swiper.params.navigation && typeof swiper.params.navigation === "object") {
    swiper.params.navigation.prevEl = prevRef.value;
    swiper.params.navigation.nextEl = nextRef.value;
  }
};
</script>