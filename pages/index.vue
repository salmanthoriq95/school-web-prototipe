<template>
  <div>
    <!-- Hero Section -->
    <section
      class="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 class="text-5xl font-bold mb-4">
              Selamat Datang di SMK Negeri 28 Jakarta Selatan
            </h1>
            <p class="text-xl text-gray-100 mb-8">
              Pendidikan Vokasi Berkualitas untuk Masa Depan Cemerlang
            </p>
            <div class="flex gap-4">
              <NuxtLink
                to="/program"
                class="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
              >
                Lihat Program
              </NuxtLink>
              <button
                class="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-green-600"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
          <div class="bg-white rounded-lg p-4">
            <!-- Placeholder untuk foto -->
            <div
              class="w-full h-80 bg-gray-300 rounded-lg flex items-center justify-center"
            >
              <span class="text-gray-600"><img src="https://www.smkn28jakarta.sch.id/upload/picture/63622012osis2024_2025.JPG"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Visi Misi -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          Visi & Misi
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-green-50 p-8 rounded-lg border-l-4 border-green-600">
            <h3 class="text-2xl font-bold text-green-600 mb-4">Visi</h3>
            <p class="text-gray-700 leading-relaxed">
              Menjadi sekolah menengah kejuruan yang unggul dalam menghasilkan
              lulusan berkompetensi tinggi, berkarakter, dan siap beradaptasi di
              era digital.
            </p>
          </div>
          <div class="bg-blue-50 p-8 rounded-lg border-l-4 border-blue-600">
            <h3 class="text-2xl font-bold text-blue-600 mb-4">Misi</h3>
            <ul class="text-gray-700 space-y-2">
              <li>
                ✓ Menyediakan pendidikan berkualitas sesuai standar industri
              </li>
              <li>✓ Mengembangkan keterampilan praktis dan teori</li>
              <li>✓ Membentuk karakter dan kepribadian siswa</li>
              <li>✓ Mempersiapkan lulusan untuk dunia kerja</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Program Didik -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          Program Pendidikan
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <div class="h-40 bg-orange-400 flex items-center justify-center">
              <span class="text-white text-lg font-bold">Perhotelan</span>
            </div>
            <div class="p-4">
              <h3 class="font-bold text-gray-800 mb-2">Program Perhotelan</h3>
              <p class="text-sm text-gray-600">
                Persiapan profesional untuk industri perhotelan dan pariwisata
              </p>
            </div>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <div class="h-40 bg-red-400 flex items-center justify-center">
              <span class="text-white text-lg font-bold">Kuliner</span>
            </div>
            <div class="p-4">
              <h3 class="font-bold text-gray-800 mb-2">Program Kuliner</h3>
              <p class="text-sm text-gray-600">
                Pelatihan seni kuliner dan manajemen restoran
              </p>
            </div>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <div class="h-40 bg-blue-400 flex items-center justify-center">
              <span class="text-white text-lg font-bold">Keperawatan</span>
            </div>
            <div class="p-4">
              <h3 class="font-bold text-gray-800 mb-2">Asisten Keperawatan</h3>
              <p class="text-sm text-gray-600">
                Pendidikan kesehatan dan keperawatan profesional
              </p>
            </div>
          </div>

          <div
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <div class="h-40 bg-purple-400 flex items-center justify-center">
              <span class="text-white text-lg font-bold">Sosial</span>
            </div>
            <div class="p-4">
              <h3 class="font-bold text-gray-800 mb-2">Pekerjaan Sosial</h3>
              <p class="text-sm text-gray-600">
                Program pengembangan kerja sosial dan masyarakat
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistik -->
    <section
      class="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <p class="text-5xl font-bold mb-2">1200+</p>
            <p class="text-lg">Siswa Aktif</p>
          </div>
          <div class="text-center">
            <p class="text-5xl font-bold mb-2">95%</p>
            <p class="text-lg">Tingkat Kelulusan</p>
          </div>
          <div class="text-center">
            <p class="text-5xl font-bold mb-2">50+</p>
            <p class="text-lg">Pendidik Berpengalaman</p>
          </div>
          <div class="text-center">
            <p class="text-5xl font-bold mb-2">4</p>
            <p class="text-lg">Program Studi</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Berita Terbaru -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-800">
          Berita Terbaru
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <article
            class="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <div class="h-48 bg-gray-300 flex items-center justify-center">
              <span class="text-gray-600">Foto Berita</span>
            </div>
            <div class="p-6">
              <p class="text-sm text-gray-500 mb-2">18 Nov 2025</p>
              <h3 class="text-xl font-bold text-gray-800 mb-3">
                Upacara Bendera di SMKN 28 Jakarta
              </h3>
              <p class="text-gray-600 text-sm mb-4">Selengkapnya →</p>
            </div>
          </article>

          <article
            class="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <div class="h-48 bg-gray-300 flex items-center justify-center">
              <span class="text-gray-600">Foto Berita</span>
            </div>
            <div class="p-6">
              <p class="text-sm text-gray-500 mb-2">15 Nov 2025</p>
              <h3 class="text-xl font-bold text-gray-800 mb-3">
                Peluncuran Sistem Manajemen Pembelajaran
              </h3>
              <p class="text-gray-600 text-sm mb-4">Selengkapnya →</p>
            </div>
          </article>

          <article
            class="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <div class="h-48 bg-gray-300 flex items-center justify-center">
              <span class="text-gray-600">Foto Berita</span>
            </div>
            <div class="p-6">
              <p class="text-sm text-gray-500 mb-2">10 Nov 2025</p>
              <h3 class="text-xl font-bold text-gray-800 mb-3">
                Kompetisi Keterampilan Antar Kelas
              </h3>
              <p class="text-gray-600 text-sm mb-4">Selengkapnya →</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Metadata halaman
useHead({
  title: "Beranda - SMK Negeri 28 Jakarta",
  meta: [
    {
      name: "description",
      content: "SMK Negeri 28 Jakarta - Pendidikan Vokasi Berkualitas",
    },
  ],
});
</script>
