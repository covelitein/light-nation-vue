<template>
  <section class="min-h-[100vh] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.9),rgba(0,0,0,0.5)),url('~/assets/imgs/home-hero.jpg')] bg-cover bg-center bg-no-repeat rounded-b-xl w-full pb-20">
    <Header />
    <Hero />
   </section>
   <UpcomingPrograms />
   <About />
   <BranchesSection />
   <Services />
   <LeadPastor />
   <Cta />
   <Footer />
</template>

<script setup>
  import Header from '~/components/sections/Header.vue'
  import Hero from '~/components/sections/Hero.vue'
  import UpcomingPrograms from '~/components/sections/UpcomingPrograms.vue'
  import About from '~/components/sections/About.vue'
  import BranchesSection from '~/components/sections/BranchesSection.vue'
  import Services from '~/components/sections/Services.vue'
  import LeadPastor from '~/components/sections/LeadPastor.vue'
  import Cta from '~/components/sections/Cta.vue'
  import Footer from '~/components/sections/Footer.vue'
</script>

