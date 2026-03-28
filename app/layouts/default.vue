<script setup lang="ts">
const route = useRoute()

// https://nuxt.com/docs/4.x/getting-started/seo-meta#with-definepagemeta
useHead({
  meta: [{ property: 'og:title', content: `App Name - ${route.meta.title}` }],
})

</script>

<template>
  <UTheme :ui="{
    button: {
      base: 'rounded-full'
    }
  }">
    <Header />
    <UMain>
      <slot />
      <Nav />
    </UMain>
    <Footer />
  </UTheme>
</template>
