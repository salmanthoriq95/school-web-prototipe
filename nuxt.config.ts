// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-01-17",
  devtools: { enabled: true },

  // Module yang digunakan
  modules: ["@nuxtjs/tailwindcss"],

  // Konfigurasi runtimeConfig untuk ENV variables
  runtimeConfig: {
    public: {
      schoolName: "SMK Negeri 28 Jakarta",
      schoolPhone: "021-7692004",
      schoolEmail: "info@smkn28jakarta.sch.id",
    },
  },
});
