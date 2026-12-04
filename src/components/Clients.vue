<template>
  <div id="clients" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Clients</h2>
        <p class="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Trusted by Industry Leaders
        </p>
        <p class="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
          We are proud to have established long-term partnerships with some of the most respected manufacturing companies.
        </p>
      </div>

      <!-- Clients Grid -->
      <div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:gap-8">
        <div 
          v-for="(client, index) in clients" 
          :key="index"
          class="col-span-1 flex flex-col justify-center items-center py-8 px-6 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-200 group relative"
          :title="client.name"
        >
          <div class="flex items-center justify-center h-12 w-full mb-2">
            <img 
              v-if="client.logo"
              :src="client.logo" 
              :alt="client.name"
              class="max-h-full max-w-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
              @error="client.logo = null"
            />
            <div v-else class="text-sm font-bold text-gray-400 group-hover:text-blue-700 transition-colors duration-200 text-center uppercase">
              {{ client.name }}
            </div>
          </div>
          <span class="text-xs font-semibold text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
            {{ client.name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const clients = [
  { name: 'PT. TOYOTA', logo: '/images/clients/toyota.png' },
  { name: 'PT. SUZUKI', logo: null },
  { name: 'PT. ASTRA HONDA MOTOR', logo: '/images/clients/honda.png' },
  { name: 'PT. GS BATERAI', logo: null },
  { name: 'PT. YMMI', logo: '/images/clients/ymmi.png' },
  { name: 'PT. HINO MOTORS', logo: '/images/clients/hino.png' },
  { name: 'PT. DENSO INDONESIA', logo: '/images/clients/denso.png' },
  { name: 'PT. SHOWA MULTI', logo: '/images/clients/showa.png' }
];
</script>
