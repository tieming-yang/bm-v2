<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const router = useRouter()

const screens = useScreens()
const isRoot = computed(() => route.path === "/")

</script>

<template>
  <header class="fixed z-50 w-svw bottom-7">
    <nav class="flex h-full mx-auto w-fit gap-3 items-center-safe">
      <ul
        class="flex h-full px-5 py-2 leading-none border backdrop-blur rounded-3xl border-default bg-default/75 justify-center-safe items-center-safe gap-3"
      >
        <li
          v-for="screen of screens"
          class="m-0"
        >
          <ULink
            :to="screen.to"
            class="inline-flex items-center"
          >
            <UIcon
              class="size-7"
              :name="screen.icon"
            />
          </ULink>
        </li>

        <UDrawer>
          <UButton
            label="works"
            color="neutral"
            variant="outline"
          />

          <template #content>
            <Placeholder class="h-48 m-4" />
          </template>
        </UDrawer>
      </ul>

      <UButton
        v-if="!isRoot"
        color="neutral"
        variant="outline"
        size="xl"
        icon="i-lucide-undo-2"
        class="fixed left-0 translate-x-3 bottom-8"
        @click="router.back()"
      />
    </nav>
  </header>
</template>

<style></style>