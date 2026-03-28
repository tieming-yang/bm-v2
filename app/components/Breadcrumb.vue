<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()

const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  const segments = route.path.split('/').filter(Boolean)

  return [
    { label: 'home', to: '/' },
    ...segments.map((segment, index) => {
      const to = `/${segments.slice(0, index + 1).join('/')}`
      const isLast = index === segments.length - 1

      return {
        label: segment.replace(/-/g, ' '),
        ...(isLast ? {} : { to })
      } satisfies BreadcrumbItem
    })
  ]
})
</script>

<template>
  <UBreadcrumb
    v-if="breadcrumbItems.length > 1"
    :items="breadcrumbItems"
  />
</template>
