<script setup lang="ts">
const accountMenu = ref(false)
const router = useRouter()

const goProfile = () => {
  router.push('/account')
}

const logout = () => {
  router.push('/')
}
</script>

<template>
  <v-app-bar color="primary" dark flat>
    <v-toolbar-title class="font-weight-bold"> My App </v-toolbar-title>

    <v-spacer />

    <v-menu v-model="accountMenu" offset-y>
      <template #activator="{ props }">
        <v-btn v-bind="props" icon>
          <v-avatar size="36" color="white">
            <v-icon class="w-full h-full">mdi-account</v-icon>
          </v-avatar>
        </v-btn>
      </template>

      <v-list>
        <v-list-item @click="goProfile">
          <v-list-item-title>Profile</v-list-item-title>
        </v-list-item>
        <v-list-item @click="logout">
          <v-list-item-title>Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>
