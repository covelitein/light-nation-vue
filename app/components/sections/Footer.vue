<template>
  <footer class="text-white">
    <!-- Subscribe Section -->
    <div class="py-6 px-4">
      <div class="max-w-6xl mx-auto text-center">
        <h3 class="text-xl font-semibold mb-4 text-gray-100">
          Subscribe to Our Newsletter
        </h3>
        <form
          class="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2"
          @submit.prevent="subscribe"
        >
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email address"
            class="flex-1 px-4 py-3 rounded-lg border border-gray-600 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            required
          />
          <button
            type="submit"
            class="px-6 py-3 bg-red-500 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>

    <!-- Main Footer Content -->
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Navigation Section -->
        <div>
          <h3
            class="text-lg font-semibold mb-4 text-gray-100 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-red-500"
          >
            Navigation
          </h3>
          <ul class="space-y-2">
            <li v-for="item in navigation" :key="item.text">
              <NuxtLink
                :to="item.href"
                class="text-white hover:text-red-400 transition-colors duration-200 text-sm"
              >
                {{ item.text }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Ministries Section -->
        <div>
          <h3
            class="text-lg font-semibold mb-4 text-gray-100 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-red-500"
          >
            Ministries
          </h3>
          <ul class="space-y-2">
            <li v-for="item in ministries" :key="item">
              <NuxtLink
                :to="`/${item.toLowerCase().replace(/\\s+/g, '-')}`"
                class="text-white hover:text-red-400 transition-colors duration-200 text-sm"
              >
                {{ item }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Useful Links -->
        <div>
          <h3
            class="text-lg font-semibold mb-4 text-gray-100 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-red-500"
          >
            Useful Links
          </h3>
          <ul class="space-y-2">
            <li v-for="item in usefulLinks" :key="item">
              <NuxtLink
                :to="`/${item.toLowerCase().replace(/\\s+/g, '-')}`"
                class="text-white hover:text-red-400 transition-colors duration-200 text-sm"
              >
                {{ item }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Media Section -->
        <div>
          <h3
            class="text-lg font-semibold mb-4 text-gray-100 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-red-500"
          >
            Media
          </h3>
          <ul class="space-y-2">
            <li v-for="item in mediaLinks" :key="item.text">
              <component
                :is="item.external ? 'a' : 'NuxtLink'"
                v-bind="item.external ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : { to: item.href }"
                class="text-white hover:text-red-400 transition-colors duration-200 text-sm"
              >
                {{ item.text }}
              </component>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="py-6 px-4">
      <div
        class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div class="text-white text-sm">
          ©2025 Light Nation, All Rights Reserved
        </div>
        <div class="flex flex-wrap gap-6 justify-center">
          <NuxtLink
            v-for="item in policies"
            :key="item.text"
            :to="item.href"
            class="text-white hover:text-red-400 transition-colors duration-200 text-sm"
          >
            {{ item.text }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from "vue";

const email = ref("");

const subscribe = () => {
  console.log("Subscribed:", email.value);
  email.value = "";
};

const navigation = [
  { text: "Home", href: "/#home" },
  { text: "Branches", href: "/#branches" },
  { text: "About", href: "/#about" },
  { text: "Services", href: "/#services" },
  { text: "Programs", href: "/#programs" },
  { text: "Offerings", href: "/offering" },
  { text: "Login", href: "/#login" },
  { text: "Connect with us", href: "/#connect-with-us" },
];

const ministries = [
  "About Us",
  "Become a member",
  "First Times",
  "Offerings",
  "Upcoming Programs",
  "Online Community",
];

const usefulLinks = [
  "Streams of Life",
  "Bible Study",
  "Evangelism",
  "Drama",
  "Children Department",
];

const mediaLinks = [
  { text: "ISM", href: "/#ism" },
  { text: "Ambience TV", href: "/#ambience-tv" },
  { text: "Free At Last", href: "/#free-at-last" },
  { text: "Watch Here", href: "/#watch-here" },
  { text: "Watch on Youtube", href: "https://youtube.com", external: true },
  { text: "Watch on Ambience TV", href: "/#watch-ambience-tv" },
  { text: "Watch on Facebook", href: "https://facebook.com", external: true },
];

const policies = [
  { text: "Terms of Use", href: "/#terms" },
  { text: "Privacy Policy", href: "/#privacy" },
  { text: "Cookie Policy", href: "/#cookies" },
];
</script>
