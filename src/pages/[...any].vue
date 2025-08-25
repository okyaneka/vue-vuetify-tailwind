<script setup lang="ts">
const route = useRoute()

const randomPath = () => {
  return `/${Math.random().toString(36).substring(2, 15)}`
}
</script>

<template>
  <section class="h-screen w-screen flex flex-col items-center justify-center gap-4">
    <h1>Hello {{ route.path }}!</h1>

    <div class="flex gap-2">
      <router-link to="/">Go Home</router-link>
      <router-link :to="randomPath()">Go Random</router-link>
    </div>
  </section>
</template>
