<script setup lang="ts">
import LayoutDefault from './layouts/default.vue'
import LayoutCustom from './layouts/custom.vue'

const layouts = {
  default: LayoutDefault,
  custom: LayoutCustom,
}

const route = useRoute()

const layout = computed(() => {
  const name = route.meta.layout as keyof typeof layouts
  return layouts[name] || layouts.default
})
</script>

<template>
  <v-app>
    <component :is="layout">
      <router-view />
    </component>
  </v-app>
</template>
