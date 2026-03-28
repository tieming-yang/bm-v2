// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // https://nuxt.com/docs/4.x/getting-started/transitions#page-transitions
  app: {
    pageTransition: {
      name: 'fade',
      mode: 'out-in', // default
    },
    // TODO: not implemented yet
    // layoutTransition: {
    //   name: 'slide',
    //   mode: 'out-in', 
    // },
  },

  // https://nuxt.com/docs/4.x/guide/concepts/rendering#client-side-rendering
  ssr: false,
  hooks: {
    "prerender:routes"({ routes }) {
      routes.clear() // Do not generate any routes (except the defaults)
    }
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/ui',
  ],
  css: ['~/assets/css/main.css'],
  ui: {
    theme: {
      colors: [
        'primary',
        'secondary',
        'tertiary',
        'info',
        'success',
        'warning',
        'error'
      ]
    }
  },
  // https://nuxt.com/docs/4.x/getting-started/configuration#environment-variables-and-private-tokens
  /**
   * @example ```
   * <script setup lang="ts">
      const runtimeConfig = useRuntimeConfig()
    </script>
   * ```
   */
  runtimeConfig: {
    // The private keys which are only available server-side
    apiSecret: '123',
    // Keys within public are also exposed client-side
    public: {
      apiBase: '/api',
    },
  },
})