<template>
  <div class="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
    <Navbar />
    
    <main class="flex-grow">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<style scoped>
</style>
