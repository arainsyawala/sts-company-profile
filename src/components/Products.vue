<template>
  <div id="products" class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Capabilities</h2>
        <p class="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
          High-Quality Products & Fabrication
        </p>
        <p class="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
          We manufacture and supply a wide variety of industrial equipment designed for efficiency and durability.
        </p>
      </div>

      <!-- Responsive Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div 
          v-for="(product, index) in products" 
          :key="index"
          class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
        >
          <!-- Image Placeholder -->
          <div class="relative h-48 bg-gray-200">
            <img 
              :src="product.image" 
              :alt="product.name"
              class="w-full h-full object-cover"
            />
          </div>
          
          <!-- Content -->
          <div class="p-6 flex-grow flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-sm text-gray-600">
                Premium local manufacturing substituting imported quality for maximum industrial reliability.
              </p>
            </div>
            <div class="mt-4">
              <a href="#contact" class="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center transition-colors">
                Inquire Now
                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const products = [
  { name: 'Dust Collector', image: '/images/products/dust_collector.png' },
  { name: 'Centrifugal Fan', image: '/images/products/centrifugal_fan.png' },
  { name: 'Scrubber', image: '/images/products/scrubber.png' },
  { name: 'Mesin Pengayak', image: '/images/products/mesin_pengayak.png' },
  { name: 'Impeller Fan', image: '/images/products/impeller_fan.png' },
  { name: 'Conveyor', image: '/images/products/conveyor.png' },
  { name: 'Rotary Machine', image: '/images/products/rotary_machine.png' },
  { name: 'Vacum Press Machine', image: '/images/products/vacum_press_machine.png' },
  { name: 'Control Panel', image: '/images/products/control_panel.png' },
  { name: 'Part Machining', image: '/images/products/part_machining.png' }
];
</script>
