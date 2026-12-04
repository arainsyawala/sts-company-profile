<template>
  <footer id="contact" class="bg-gray-900 text-white border-t border-gray-800">
    <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <!-- Brand & Description -->
        <div class="space-y-6">
          <span class="font-bold text-2xl text-blue-400 tracking-wider">CV. SURYA TERANG SEJAHTERA</span>
          <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
            Your reliable solution partner in engineering and fabrication, providing high-quality local products for industrial needs.
          </p>
          <div class="text-gray-400 text-sm mt-4">
            <span class="font-semibold text-gray-300 block mb-1">NPWP:</span>
            96.265.978.5-432.000
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
            Quick Links
          </h3>
          <ul role="list" class="space-y-4">
            <li>
              <a href="#" class="text-gray-400 hover:text-blue-400 transition-colors">Home</a>
            </li>
            <li>
              <a href="#about" class="text-gray-400 hover:text-blue-400 transition-colors">About Us</a>
            </li>
            <li>
              <a href="#products" class="text-gray-400 hover:text-blue-400 transition-colors">Our Products</a>
            </li>
            <li>
              <a href="#clients" class="text-gray-400 hover:text-blue-400 transition-colors">Our Clients</a>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
            Contact Us
          </h3>
          <ul role="list" class="space-y-4 text-gray-400 text-sm">
            <li class="flex items-start">
              <svg class="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>
                Jl. Kedaung Gang Tengah No. 76,<br/>
                Kel. Cimuning, Kec. Mustika Jaya,<br/>
                Kota Bekasi, Provinsi Jawa Barat
              </span>
            </li>
            <li class="flex items-center">
              <svg class="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>081280806155, 085899459265</span>
            </li>
            <li class="flex items-center">
              <svg class="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:suryaterangsejahtera@gmail.com" class="hover:text-white transition-colors">
                suryaterangsejahtera@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-sm text-gray-500">
          &copy; {{ new Date().getFullYear() }} CV. Surya Terang Sejahtera. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
