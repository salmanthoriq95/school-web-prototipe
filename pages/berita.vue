<template>
  <div>
    <!-- Breadcrumb -->
    <div class="bg-gray-100 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <p class="text-gray-600">
          <NuxtLink to="/" class="text-green-600 hover:underline"
            >Home</NuxtLink
          >
          / Berita
        </p>
      </div>
    </div>

    <!-- Header -->
    <section
      class="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12"
    >
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4">Berita & Informasi</h1>
        <p class="text-lg">
          Update terkini aktivitas dan perkembangan SMK Negeri 28 Jakarta
        </p>
      </div>
    </section>

    <!-- Search & Filter -->
    <section class="bg-white border-b border-gray-200 py-6">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex gap-4 flex-wrap">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari berita..."
            class="flex-1 min-w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
          />
          <select
            v-model="selectedCategory"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
          >
            <option value="">Semua Kategori</option>
            <option value="akademik">Akademik</option>
            <option value="olahraga">Olahraga</option>
            <option value="seni">Seni & Budaya</option>
            <option value="prestasi">Prestasi</option>
          </select>
        </div>
      </div>
    </section>

    <!-- Berita List -->
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div
          v-if="filteredBerita.length > 0"
          class="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <article
            v-for="news in filteredBerita"
            :key="news.id"
            class="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer"
            @click="selectNews(news)"
          >
            <div
              class="h-48 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center"
            >
              <span class="text-gray-600">📸</span>
            </div>
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span
                  class="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full"
                >
                  {{ news.kategori }}
                </span>
                <span class="text-sm text-gray-500">{{ news.tanggal }}</span>
              </div>
              <h3 class="text-lg font-bold text-gray-800 mb-3 line-clamp-2">
                {{ news.judul }}
              </h3>
              <p class="text-gray-600 text-sm line-clamp-3">
                {{ news.deskripsi }}
              </p>
              <div
                class="mt-4 text-green-600 font-bold text-sm hover:text-green-700"
              >
                Selengkapnya →
              </div>
            </div>
          </article>
        </div>

        <div v-else class="text-center py-12">
          <p class="text-gray-500 text-lg">Tidak ada berita ditemukan</p>
        </div>
      </div>
    </section>

    <!-- Modal Detail Berita -->
    <div
      v-if="selectedNewsItem"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="selectedNewsItem = null"
    >
      <div
        class="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto"
      >
        <div
          class="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200"
        >
          <h2 class="text-2xl font-bold text-gray-800">
            {{ selectedNewsItem.judul }}
          </h2>
          <button
            @click="selectedNewsItem = null"
            class="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>
        <div class="p-6">
          <div
            class="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200"
          >
            <span
              class="bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded-full"
            >
              {{ selectedNewsItem.kategori }}
            </span>
            <span class="text-gray-600">{{ selectedNewsItem.tanggal }}</span>
          </div>
          <p class="text-gray-700 leading-relaxed">
            {{ selectedNewsItem.deskripsiLengkap }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: "Berita - SMK Negeri 28 Jakarta",
});

const searchQuery = ref("");
const selectedCategory = ref("");
const selectedNewsItem = ref(null);

const beritaList = ref([
  {
    id: 1,
    judul: "Upacara Bendera di SMKN 28 Jakarta",
    kategori: "Akademik",
    tanggal: "18 Nov 2025",
    deskripsi:
      "Pelaksanaan upacara bendera rutin yang melibatkan seluruh siswa dan guru dalam memperingati hari Senin.",
    deskripsiLengkap:
      "Upacara bendera rutin kami selenggarakan setiap hari Senin sebagai bagian dari program karakter dan kedisiplinan. Dalam upacara ini, siswa dari berbagai kelas berbaris dengan rapi, menyanyikan lagu nasional, dan mendengarkan amanat dari kepala sekolah atau wakil kepala. Upacara bendera juga menjadi kesempatan untuk mengumumkan informasi penting dan merayakan prestasi siswa maupun guru.",
  },
  {
    id: 2,
    judul: "Peluncuran Sistem Manajemen Pembelajaran Murid Baru",
    kategori: "Akademik",
    tanggal: "15 Nov 2025",
    deskripsi:
      "Sekolah meluncurkan platform digital baru untuk meningkatkan efisiensi proses pembelajaran dan komunikasi siswa-guru.",
    deskripsiLengkap:
      "Kami dengan bangga mengumumkan peluncuran Sistem Manajemen Pembelajaran (LMS) terbaru yang dirancang khusus untuk meningkatkan kualitas pendidikan di SMK Negeri 28. Platform ini memudahkan siswa mengakses materi pembelajaran, mengumpulkan tugas, dan berkomunikasi dengan guru secara real-time. Fitur-fitur canggih juga membantu guru dalam mengelola kelas dan memberikan feedback kepada siswa.",
  },
  {
    id: 3,
    judul: "Kompetisi Keterampilan Antar Kelas Kategori Kuliner",
    kategori: "Prestasi",
    tanggal: "10 Nov 2025",
    deskripsi:
      "Siswa program kuliner berhasil menunjukkan keahlian mereka dalam kompetisi internal sekolah dengan hasil yang gemilang.",
    deskripsiLengkap:
      "Kompetisi Keterampilan Antar Kelas kategori kuliner berlangsung meriah dengan partisipasi seluruh kelas program kuliner. Peserta ditantang membuat hidangan berkualitas dalam waktu terbatas dengan bahan-bahan yang telah ditentukan. Juri profesional dari industri perhotelan memberikan penilaian berdasarkan cita rasa, presentasi, dan kreativitas. Pemenang akan mewakili sekolah di kompetisi tingkat kota.",
  },
  {
    id: 4,
    judul: "Tim Badminton Meraih Juara 1 di Turnamen Regional",
    kategori: "Olahraga",
    tanggal: "8 Nov 2025",
    deskripsi:
      "Setelah persiapan matang, tim badminton SMK Negeri 28 berhasil memenangkan turnamen regional dengan performa gemilang.",
    deskripsiLengkap:
      "Tim badminton kami tampil dengan percaya diri di turnamen badminton regional yang diikuti 15 sekolah se-DKI Jakarta. Melalui pertandingan yang sengit dan penuh strategi, para atlet kami berhasil meraih medali emas di kategori putra, putri, dan ganda campur. Pencapaian ini adalah hasil dari latihan rutin dan dedikasi tinggi seluruh anggota tim.",
  },
  {
    id: 5,
    judul: "Workshop Keterampilan Komunikasi untuk Siswa",
    kategori: "Akademik",
    tanggal: "5 Nov 2025",
    deskripsi:
      "Sekolah menyelenggarakan workshop gratis untuk meningkatkan keterampilan komunikasi dan presentasi siswa.",
    deskripsiLengkap:
      "Workshop keterampilan komunikasi diselenggarakan sebagai bagian dari program pengembangan soft skills siswa. Narasumber adalah praktisi profesional dari dunia industri yang berbagi pengalaman dan teknik komunikasi efektif. Siswa belajar tentang public speaking, komunikasi assertif, dan presentasi bisnis yang akan berguna untuk karir mereka.",
  },
  {
    id: 6,
    judul: "Penampilan Seni & Budaya Memukau di Festival Sekolah",
    kategori: "Seni",
    tanggal: "2 Nov 2025",
    deskripsi:
      "Klub seni sekolah memainkan penampilan spektakuler dalam festival budaya yang menghadirkan berbagai pertunjukan seni tradisional.",
    deskripsiLengkap:
      "Festival budaya tahunan sekolah kali ini menampilkan karya-karya seni tradisional yang indah dan memukau. Klub seni kami menampilkan tari tradisional, musik gamelan, dan seni rupa yang mencerminkan kekayaan budaya Indonesia. Penampilan berlangsung di aula sekolah dengan kehadiran ribuan pengunjung termasuk orang tua siswa dan masyarakat sekitar.",
  },
  {
    id: 7,
    judul:
      "Program Magang di Industri Perhotelan untuk Siswa Program Perhotelan",
    kategori: "Akademik",
    tanggal: "25 Okt 2025",
    deskripsi:
      "Siswa kelas XII program perhotelan mulai melaksanakan program magang di hotel-hotel bintang lima Jakarta.",
    deskripsiLengkap:
      "Program magang adalah bagian integral dari kurikulum kami yang memberikan pengalaman praktis kepada siswa. Tahun ini, siswa program perhotelan kami ditempatkan di lima hotel bintang lima terkemuka di Jakarta. Selama tiga bulan, mereka bekerja di berbagai departemen seperti front office, housekeeping, dan food & beverage service. Pengalaman ini mempersiapkan mereka untuk terjun ke dunia kerja profesional.",
  },
  {
    id: 8,
    judul: "Beasiswa Penuh untuk Siswa Berprestasi 2025",
    kategori: "Prestasi",
    tanggal: "20 Okt 2025",
    deskripsi:
      "Sekolah mengumumkan program beasiswa penuh untuk siswa berprestasi akademik dan non-akademik dari keluarga kurang mampu.",
    deskripsiLengkap:
      "Sebagai komitmen kami terhadap pendidikan berkelanjutan, SMK Negeri 28 menawarkan beasiswa penuh mencakup biaya sekolah, buku, dan seragam untuk siswa berprestasi dari keluarga dengan ekonomi lemah. Program ini diharapkan dapat memberikan kesempatan yang sama kepada semua siswa untuk meraih pendidikan berkualitas tanpa terbebani biaya.",
  },
]);

const filteredBerita = computed(() => {
  return beritaList.value.filter((news) => {
    const matchSearch =
      news.judul.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      news.deskripsi.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchCategory =
      selectedCategory.value === "" ||
      news.kategori.toLowerCase() === selectedCategory.value.toLowerCase();
    return matchSearch && matchCategory;
  });
});

const selectNews = (news) => {
  selectedNewsItem.value = news;
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
