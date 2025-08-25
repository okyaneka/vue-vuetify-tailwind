<script setup lang="ts">
const randomPath = () => {
  return `/${Math.random().toString(36).substring(2, 15)}`
}
</script>

<template>
  <section class="h-screen w-screen flex flex-col items-center justify-center gap-4">
    <h1>Hello Vue!</h1>
    <div class="flex gap-2">
      <VBtn color="primary" :to="randomPath()">Go Random</VBtn>
      <VBtn color="primary" to="/account">Account</VBtn>
    </div>
  </section>
</template>
