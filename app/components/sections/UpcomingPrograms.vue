<template>
  <section
    id="programs"
    data-aos="fade-up"
    class="max-w-[90%] mx-auto overflow-hidden pb-20 -mt-60"
  >
    <CustomSwiper :slides-per-view="3.2" :space-between="24">
      <SwiperSlide
        v-for="program in programs"
        :key="program.id"
        class="flex items-stretch"
      >
        <div
          class="relative group rounded-2xl overflow-hidden shadow-lg h-[500px] cursor-pointer"
        >
          <!-- Background -->
          <div
            class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            :style="{
              backgroundImage: `linear-gradient(to left, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${program.image})`
            }"
          />

          <!-- Fade overlay -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          ></div>

          <!-- Info -->
          <div
            class="absolute bottom-6 left-6 z-10 text-white transition-all duration-500 group-hover:opacity-0"
          >
            <h3 class="text-xl font-semibold mb-1">{{ program.title }}</h3>
            <div class="flex items-center gap-3 text-sm text-gray-300">
              <span>📅 {{ program.date }}</span>
              <span>📍 {{ program.location }}</span>
            </div>
          </div>

          <!-- Hover description -->
          <div
            class="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 py-8 bg-black/70 backdrop-blur-sm opacity-0 translate-y-10 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out z-20"
          >
            <h3 class="text-2xl font-semibold mb-3">{{ program.title }}</h3>
            <p class="text-sm mb-5 max-w-md">{{ program.description }}</p>
            <button
              class="px-5 py-2 text-sm bg-red-500 rounded-full hover:bg-red-600 transition"
            >
              Learn More
            </button>
          </div>
        </div>
      </SwiperSlide>
    </CustomSwiper>
  </section>
</template>

<script setup lang="ts">
import CustomSwiper from "../ui/CustomSwiper.vue";
import { SwiperSlide } from "swiper/vue";

const programs = [
  {
    id: 1,
    title: "Sunday Worship Encounter",
    date: "Nov 18, 2025",
    location: "Faith Auditorium, Lagos",
    image:
      "https://plus.unsplash.com/premium_photo-1698406096055-91a364147db5?auto=format&fit=crop&q=60&w=1200",
    description:
      "Join us for a powerful time of worship and the Word with our senior pastor.",
  },
  {
    id: 2,
    title: "Youth Fire Conference",
    date: "Dec 2, 2025",
    location: "Grace Chapel, Accra",
    image:
      "https://images.unsplash.com/photo-1628716926914-9e77939a4f29?auto=format&fit=crop&q=60&w=1200",
    description:
      "A 3-day spiritual awakening for the next generation of Christian leaders.",
  },
  {
    id: 3,
    title: "Night of Glory",
    date: "Dec 15, 2025",
    location: "Nairobi City Hall",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    description:
      "An all-night worship and prayer experience to close the year in victory.",
  },
  {
    id: 4,
    title: "New Year Prophetic Gathering",
    date: "Jan 8, 2026",
    location: "Abuja Main Auditorium",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
    description:
      "Step into the new year under divine direction and prophetic declarations.",
  },
];
</script>
