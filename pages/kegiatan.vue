<template>
  <div>
    <!-- Breadcrumb -->
    <div class="bg-gray-100 py-4">
      <div class="max-w-7xl mx-auto px-4">
        <p class="text-gray-600">
          <NuxtLink to="/" class="text-green-600 hover:underline"
            >Home</NuxtLink
          >
          / Kegiatan Siswa
        </p>
      </div>
    </div>

    <!-- Header -->
    <section
      class="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12"
    >
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4">Kegiatan Siswa</h1>
        <p class="text-lg">
          Eksplorasi berbagai aktivitas dan pengembangan diri siswa
        </p>
      </div>
    </section>

    <!-- Tabs Navigation -->
    <section class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex gap-0">
          <button
            @click="activeTab = 'ekstrakurikuler'"
            :class="[
              'px-6 py-4 font-bold border-b-4 transition',
              activeTab === 'ekstrakurikuler'
                ? 'border-green-600 text-green-600'
                : 'border-transparent text-gray-600 hover:text-gray-800',
            ]"
          >
            Ekstrakurikuler
          </button>
          <button
            @click="activeTab = 'osis'"
            :class="[
              'px-6 py-4 font-bold border-b-4 transition',
              activeTab === 'osis'
                ? 'border-green-600 text-green-600'
                : 'border-transparent text-gray-600 hover:text-gray-800',
            ]"
          >
            OSIS
          </button>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Ekstrakurikuler Tab -->
        <div v-if="activeTab === 'ekstrakurikuler'">
          <h2 class="text-3xl font-bold mb-8 text-gray-800">
            Program Ekstrakurikuler
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              v-for="ekskul in ekstrakurikulers"
              :key="ekskul.id"
              class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div
                class="h-48 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center"
              >
                <span class="text-gray-600 text-lg">📸 {{ ekskul.nama }}</span>
              </div>
              <div class="p-6">
                <h3 class="text-2xl font-bold text-green-600 mb-4">
                  {{ ekskul.nama }}
                </h3>

                <div class="mb-4">
                  <h4 class="font-bold text-gray-800 mb-2">Deskripsi</h4>
                  <p class="text-gray-700 text-sm">{{ ekskul.deskripsi }}</p>
                </div>

                <div class="mb-4">
                  <h4 class="font-bold text-gray-800 mb-2">Prestasi</h4>
                  <ul class="text-gray-700 text-sm space-y-1">
                    <li v-for="prestasi in ekskul.prestasi" :key="prestasi">
                      • {{ prestasi }}
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-bold text-gray-800 mb-2">Pelatih</h4>
                  <p class="text-gray-700 text-sm">{{ ekskul.pelatih }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- OSIS Tab -->
        <div v-if="activeTab === 'osis'">
          <h2 class="text-3xl font-bold mb-8 text-gray-800">
            Organisasi Siswa Intra Sekolah (OSIS)
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <div
                class="h-80 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center mb-6"
              >
                <span class="text-gray-600">📸 Foto OSIS</span>
              </div>
            </div>

            <div>
              <div class="mb-6">
                <h3 class="text-2xl font-bold text-green-600 mb-3">
                  Tentang OSIS
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  OSIS adalah organisasi yang mengembangkan kepemimpinan,
                  kreativitas, dan tanggung jawab siswa terhadap sekolah dan
                  masyarakat.
                </p>
              </div>

              <div class="mb-6">
                <h3 class="font-bold text-gray-800 mb-3">Prestasi OSIS</h3>
                <ul class="text-gray-700 space-y-2">
                  <li
                    v-for="prestasi in osisPrestasi"
                    :key="prestasi"
                    class="flex items-start gap-2"
                  >
                    <span class="text-green-600">✓</span>
                    <span>{{ prestasi }}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="font-bold text-gray-800 mb-3">Program Kerja</h3>
                <ul class="text-gray-700 space-y-2">
                  <li
                    v-for="program in osisProgram"
                    :key="program"
                    class="flex items-start gap-2"
                  >
                    <span class="text-blue-600">→</span>
                    <span>{{ program }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Struktur OSIS -->
          <div class="bg-gray-50 p-8 rounded-lg">
            <h3 class="text-2xl font-bold text-green-600 mb-8">
              Struktur Organisasi OSIS 2024-2025
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div
                v-for="anggota in osisMember"
                :key="anggota.id"
                class="bg-white p-4 rounded-lg text-center shadow"
              >
                <div
                  class="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3 flex items-center justify-center"
                >
                  <span class="text-gray-600">👤</span>
                </div>
                <h4 class="font-bold text-gray-800 mb-1">{{ anggota.nama }}</h4>
                <p class="text-green-600 font-bold text-sm mb-1">
                  {{ anggota.jabatan }}
                </p>
                <p class="text-gray-600 text-xs">{{ anggota.kelas }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: "Kegiatan Siswa - SMK Negeri 28 Jakarta",
});

const activeTab = ref("ekstrakurikuler");

const ekstrakurikulers = ref([
  {
    id: 1,
    nama: "Pramuka",
    deskripsi:
      "Organisasi kepramukaan yang mengembangkan kepemimpinan, disiplin, dan karakter. Siswa belajar tentang petualangan outdoor dan survival skills.",
    pelatih: "Bapak Sutrisno, S.Pd",
    prestasi: [
      "Juara 1 Lomba Pramuka DKI Jakarta 2024",
      "Peserta Jambore Nasional 2023",
      "Sertifikasi Advanced Scout",
    ],
  },
  {
    id: 2,
    nama: "PMR (Palang Merah Remaja)",
    deskripsi:
      "Program kesehatan dan kemanusiaan yang melatih siswa dalam memberikan pertolongan pertama dan edukasi kesehatan masyarakat.",
    pelatih: "Ibu Siti Nurhaliza, S.Kes",
    prestasi: [
      "Juara 2 Lomba PMR Se-Jakarta",
      "Program Donor Darah 2024",
      "Pelatihan First Aid Certified",
    ],
  },
  {
    id: 3,
    nama: "Paskibra",
    deskripsi:
      "Pasukan upacara yang merepresentasikan sekolah dalam acara-acara formal dan nasional dengan disiplin dan profesionalisme tinggi.",
    pelatih: "Bapak Hendra Wijaya, S.Pd",
    prestasi: [
      "Juara 1 Paskibra Se-DKI 2024",
      "Paskibra Terbaik Hari Kemerdekaan",
      "Peserta Paskibra Presiden",
    ],
  },
  {
    id: 4,
    nama: "Badminton",
    deskripsi:
      "Klub olahraga badminton yang mengasah keterampilan dan semangat sportivitas siswa melalui latihan dan kompetisi regular.",
    pelatih: "Bapak Riandi Pratama",
    prestasi: [
      "Juara 1 Kategori Putra Turnamen Antar Sekolah",
      "Peserta PON Jawa Barat",
      "Ranking Nasional 10 Besar",
    ],
  },
  {
    id: 5,
    nama: "Basket",
    deskripsi:
      "Tim basket sekolah yang kompetitif dan berdedikasi untuk meraih prestasi tinggi di tingkat regional maupun nasional.",
    pelatih: "Bapak Eka Sulistyo, S.Pd",
    prestasi: [
      "Juara 2 Turnamen Basketball DKI 2024",
      "Semifinal Popnas 2024",
      "Development Program Atlet Muda",
    ],
  },
  {
    id: 6,
    nama: "Seni dan Budaya",
    deskripsi:
      "Komunitas seni yang mengembangkan bakat siswa dalam tari tradisional, musik, dan seni rupa dengan bimbingan profesional.",
    pelatih: "Ibu Ratna Sari, S.Sn",
    prestasi: [
      "Juara 1 Lomba Tari Tradisional",
      "Festival Seni Antar Sekolah 2024",
      "Penampilan di Gedung Kesenian Jakarta",
    ],
  },
]);

const osisPrestasi = ref([
  "Penghargaan OSIS Berprestasi Se-DKI Jakarta 2024",
  "Program Kemanusiaan Terbaik",
  "Penghargaan Kepemimpinan Siswa",
  "Festival OSIS Nasional 2024",
]);

const osisProgram = ref([
  "Program Baksos ke Panti Asuhan",
  "Kampanye Lingkungan Hijau",
  "Pelatihan Kepemimpinan",
  "Porseni (Pertandingan Olahraga dan Seni)",
  "Mentoring dan Bimbingan Akademik",
]);

const osisMember = ref([
  { id: 1, nama: "Ahmad Rizki", jabatan: "Ketua Umum", kelas: "XII-A" },
  { id: 2, nama: "Siti Nurhaliza", jabatan: "Wakil Ketua", kelas: "XII-B" },
  { id: 3, nama: "Budi Santoso", jabatan: "Sekretaris", kelas: "XII-C" },
  { id: 4, nama: "Ratna Dewi", jabatan: "Bendahara", kelas: "XII-D" },
  {
    id: 5,
    nama: "Ricky Pratama",
    jabatan: "Koordinator Divisi",
    kelas: "XI-A",
  },
]);
</script>
