<template>
  <div class="min-h-screen bg-gray-100 py-10">
    <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
      Visiting Card Collection
    </h1>

    <div class="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3 px-4">
      <!-- Card 1: Navy Gold Theme -->
      <div class="space-y-3">
        <!-- Front Side -->
        <div class="aspect-[1.75/1] rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-[#0A2342] to-[#122B49] flex flex-col justify-between text-white">
          <div class="p-6 flex flex-col justify-center items-center flex-1">
            <div class="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-2xl font-bold">
              L
            </div>
            <h2 class="mt-3 text-lg font-semibold tracking-wide">COMPANY LOGO</h2>
            <p class="text-xs text-gray-300">Your Slogan Here</p>
          </div>
          <div class="h-8 bg-yellow-500 flex items-center justify-center text-gray-900 font-semibold text-sm">
            www.yourclub.com
          </div>
        </div>

        <!-- Back Side -->
        <div class="aspect-[1.75/1] rounded-xl overflow-hidden shadow-md bg-[#F8D56B] text-gray-900 flex flex-col justify-between">
          <div class="p-6">
            <h3 class="font-bold text-lg">Martin Saenz</h3>
            <p class="text-sm text-gray-700 mb-4">Modeling Designer</p>
            <div class="space-y-1 text-sm">
              <p>📞 +070 6754 76854</p>
              <p>✉️ yourmail@gmail.com</p>
              <p>🌐 urwebsitename.com</p>
              <p>📍 Street Crossroad 123</p>
            </div>
          </div>
          <div class="bg-[#0A2342] text-yellow-500 text-center py-2 text-sm font-semibold">
            COMPANY LOGO
          </div>
        </div>
      </div>

      <!-- Card 2: Mustard Modern Theme -->
      <div class="space-y-3">
        <!-- Front Side -->
        <div class="aspect-[1.75/1] bg-white rounded-xl overflow-hidden shadow-md border border-gray-200 flex">
          <div class="w-1/3 bg-[#FFC107] flex flex-col items-center justify-center space-y-3">
            <div class="bg-gray-900 w-10 h-10 rounded-full"></div>
            <div class="bg-gray-900 w-3 h-3 rounded-full"></div>
            <div class="bg-gray-900 w-3 h-3 rounded-full"></div>
          </div>
          <div class="flex-1 flex flex-col justify-center items-center">
            <div class="text-center">
              <div class="bg-gray-900 w-10 h-10 mx-auto mb-2 rounded-md"></div>
              <h3 class="text-xl font-semibold text-gray-800">Company Name</h3>
              <p class="text-xs text-gray-500">Tagline Goes Here</p>
            </div>
          </div>
        </div>

        <!-- Back Side -->
        <div class="aspect-[1.75/1] bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 flex">
          <div class="bg-[#FFC107] w-1/4 flex flex-col items-center justify-center space-y-3">
            <div class="bg-gray-900 w-3 h-3 rounded-full"></div>
            <div class="bg-gray-900 w-3 h-3 rounded-full"></div>
            <div class="bg-gray-900 w-3 h-3 rounded-full"></div>
          </div>
          <div class="flex-1 p-6">
            <h3 class="text-xl font-semibold text-gray-800">Your Name Here</h3>
            <p class="text-sm text-gray-500 mb-3">Graphic Designer</p>
            <div class="space-y-1 text-sm text-gray-600">
              <p>📞 000 123 456 7890</p>
              <p>✉️ yourmail@example.com</p>
              <p>📍 Street Address Here</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Card 3: Red & Dark Gray Theme -->
      <div class="space-y-3">
        <!-- Front Side -->
        <div class="aspect-[1.75/1] bg-gradient-to-br from-[#1F2937] to-[#374151] text-white rounded-xl shadow-md overflow-hidden flex flex-col justify-center items-center">
          <h3 class="text-lg font-semibold">YOUR LOGO</h3>
          <p class="text-xs text-gray-300">Your Tagline Here</p>
          <div class="bg-gradient-to-r from-red-600 to-red-500 h-3 w-full mt-4"></div>
        </div>

        <!-- Back Side -->
        <div class="aspect-[1.75/1] bg-gradient-to-br from-[#1F2937] to-[#374151] text-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between">
          <div class="p-5">
            <h2 class="text-xl font-bold mb-1">Name Surname</h2>
            <p class="text-sm text-gray-300 mb-3">Job Position</p>
            <div class="space-y-1 text-sm">
              <p>📞 +000 111 222 333</p>
              <p>✉️ yourmail@example.com</p>
              <p>📍 123 Road, Block A</p>
              <p>🌐 yourwebsite.com</p>
            </div>
          </div>
          <div class="bg-gradient-to-r from-red-600 to-red-500 h-3"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Static example data. You can later loop dynamic data here.
</script>