<template>
  <header class="w-full">
    <!-- Top Bar (mobile) -->
    <div class="sm:hidden bg-black/40 flex justify-between text-white p-5 items-center gap-3 sm:gap-6">
      <div class="flex items-center gap-1 sm:gap-2">
        <PhoneForwarded class="text-red-500 w-5 h-5" />
        <span class="max-sm:text-[0.7rem]">+234 901 234 5678</span>
      </div>
      <div class="flex items-center gap-1 sm:gap-2">
        <Mail class="text-red-500 w-5 h-5" />
        <span class="max-sm:text-[0.7rem]">info@lightnation.com</span>
      </div>
    </div>

    <!-- Main Header -->
    <div class="w-full py-3 px-4 sm:px-6 md:px-10 lg:px-20">
      <div class="flex items-center justify-between">
        <h1 class="text-white text-2xl sm:text-3xl font-bold">
          LightNation
        </h1>

        <div class="flex items-center gap-3 sm:gap-6">
          <!-- Contact info for large screens -->
          <div class="hidden sm:flex text-white text-xs sm:text-sm items-center gap-6">
            <div class="flex items-center gap-2">
              <PhoneForwarded class="text-red-500 w-4 h-4" />
              <span>+234 901 234 5678</span>
            </div>
            <div class="flex items-center gap-2">
              <Mail class="text-red-500 w-4 h-4" />
              <span>info@lightnation.com</span>
            </div>
          </div>

          <!-- Mobile menu button -->
          <button
            class="lg:hidden text-white p-2 -mr-2"
            @click="drawerOpen = true"
            aria-label="Open menu"
          >
            <Menu class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Desktop Navigation -->
    <div class="hidden lg:flex items-center justify-between bg-black/50 backdrop-blur-sm border-t border-b border-white/10 w-full px-20 py-4">
      <nav class="py-2">
        <ul class="flex items-center gap-10 text-white text-sm font-medium">
          <li v-for="link in links" :key="link.href">
            <NuxtLink
              :to="link.href"
              class="transition"
              :class="isActiveLink(link.href)
                ? 'text-red-400 font-semibold'
                : 'hover:text-red-500 text-white'"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-4">
        <NuxtLink to="/auth">
          <button class="px-6 py-2 h-auto text-sm font-medium border border-red-500 hover:border-red-600 bg-transparent text-red-500 hover:text-red-600 rounded-sm transition">
            Login
          </button>
        </NuxtLink>
        <NuxtLink to="/auth">
          <button class="px-6 py-2 h-auto text-sm font-medium rounded-sm bg-red-500 hover:bg-red-600 text-white transition">
            Register
          </button>
        </NuxtLink>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <transition name="fade">
      <div
        v-if="drawerOpen"
        class="fixed inset-0 bg-black/60 z-40"
        @click.self="drawerOpen = false"
      >
        <div
          class="fixed top-0 right-0 w-72 sm:w-80 h-full bg-[#0b0b0b] p-5 flex flex-col justify-between z-50"
        >
          <!-- Header -->
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-white text-lg font-semibold">Menu</h2>
            <button
              @click="drawerOpen = false"
              class="text-white hover:text-red-500 transition"
            >
              <X class="w-6 h-6" />
            </button>
          </div>

          <!-- Nav -->
          <nav class="flex-1 overflow-y-auto">
            <ul class="space-y-2">
              <li v-for="link in links" :key="link.href">
                <NuxtLink
                  :to="link.href"
                  @click="drawerOpen = false"
                  class="block px-3 py-2 text-base font-medium rounded-lg transition"
                  :class="isActiveLink(link.href)
                    ? 'text-red-400 bg-white/5'
                    : 'text-white hover:text-red-500 hover:bg-white/5'"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Footer Buttons -->
          <div class="border-t border-white/10 pt-4 flex flex-col gap-3">
            <NuxtLink to="/auth" @click="drawerOpen = false">
              <button class="w-full px-6 py-3 border border-red-500 text-red-500 hover:text-red-600 hover:border-red-600 rounded-sm transition">
                Login
              </button>
            </NuxtLink>
            <NuxtLink to="/auth" @click="drawerOpen = false">
              <button class="w-full px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-sm transition">
                Register
              </button>
            </NuxtLink>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { Mail, PhoneForwarded, Menu, X } from "lucide-vue-next";

const drawerOpen = ref(false);
const hash = ref("");
const route = useRoute();

const updateHash = () => {
  hash.value = window.location.hash || "";
};

onMounted(() => {
  updateHash();
  window.addEventListener("hashchange", updateHash);
});
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", updateHash);
});

const links = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Programs", href: "/#programs" },
  { label: "Branches", href: "/#branches" },
  { label: "Services", href: "/#services" },
  { label: "Offerings", href: "/offering" },
];

function isActiveLink(href: string) {
  try {
    if (href.startsWith("/#")) {
      const anchor = href.split("#")[1] ? `#${href.split("#")[1]}` : "";
      if (route.path === "/") {
        if (anchor === "#home") {
          return hash.value === "" || hash.value === "#home";
        }
        return hash.value === anchor;
      }
      return false;
    }
    return href === route.path;
  } catch {
    return false;
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
