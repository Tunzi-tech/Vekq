export default defineNuxtConfig({
  modules: ['@nuxtjs/supabase'],
  css: ['~/assets/css/main.css'],
  supabase: {
    // Authentication redirects will be enabled when the login flow is implemented.
    redirect: false
  },
  devtools: {
    enabled: true
  }
})
