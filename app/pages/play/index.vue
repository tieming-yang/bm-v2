<script lang="ts" setup>
const route = useRoute()

</script>

<template>
  <header>
    <nav>
      <ul>
        <li>
          <NuxtLink :to="`${route.path}/hellow-world`">hellow world</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="`${route.path}/handling-user-input`">handling-user-input</NuxtLink>
        </li>
        <li>

          <NuxtLink :to="`${route.path}/attribute-bindings`">attribute-bindings</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="`${route.path}/conditionals-and-loops`">conditionals-and-loops</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="`${route.path}/fetch-data`">fetch-data</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="`${route.path}/crud`">crud</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>


<style></style>