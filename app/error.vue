<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()
</script>

<template>
  <NuxtLayout>
    <UApp>
      <UError :clear="{
        color: 'neutral',
        size: 'xl', icon: 'i-lucide-arrow-left',
        class: 'rounded-full',
        label: '返回主頁'
      }" :error="{
        statusCode: 404,
        statusMessage: '錯誤頁面',
        message: '很抱歉，您所找的頁面並不存在。'
      }" />
    </UApp>
  </NuxtLayout>
</template>
