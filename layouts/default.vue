<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Header/Navigation -->
    <header class="bg-white shadow">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div
              class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold"
            >
              S
            </div>
            <h1 class="text-xl font-bold text-gray-800">SMKN 28 Jakarta</h1>
          </div>

          <ul class="hidden md:flex gap-6 items-center">
            <li>
              <NuxtLink
                to="/"
                class="text-gray-700 hover:text-green-600 transition"
                >Home</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/program"
                class="text-gray-700 hover:text-green-600 transition"
                >Program</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/kegiatan"
                class="text-gray-700 hover:text-green-600 transition"
                >Kegiatan</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/berita"
                class="text-gray-700 hover:text-green-600 transition"
                >Berita</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="/kontak"
                class="text-gray-700 hover:text-green-600 transition"
                >Kontak</NuxtLink
              >
            </li>
          </ul>

          <button class="md:hidden text-gray-700">
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 class="text-lg font-bold mb-4">SMK Negeri 28 Jakarta</h3>
            <p class="text-gray-300 text-sm">
              Pusat Keunggulan Pendidikan Vokasi di Jakarta Selatan
            </p>
          </div>
          <div>
            <h4 class="font-bold mb-4">Kontak</h4>
            <ul class="text-sm text-gray-300 space-y-2">
              <li>📞 021-7692004</li>
              <li>📧 info@smkn28jakarta.sch.id</li>
              <li>📍 Jalan Maritim No. 26 Jakarta Selatan</li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-4">Ikuti Kami</h4>
            <div class="flex gap-4">
              <a href="#" class="text-gray-300 hover:text-white">Facebook</a>
              <a href="#" class="text-gray-300 hover:text-white">Instagram</a>
              <a href="#" class="text-gray-300 hover:text-white">Twitter</a>
            </div>
          </div>
        </div>
        <div
          class="border-t border-gray-700 pt-8 text-center text-sm text-gray-400"
        >
          <p>&copy; 2025 SMK Negeri 28 Jakarta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Scoped styles jika diperlukan */
</style>
