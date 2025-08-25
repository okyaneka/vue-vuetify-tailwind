<script setup lang="ts"></script>

<template>
  <v-card class="mx-auto" max-width="350" elevation="3">
    <v-card-item>
      <div class="d-flex align-center">
        <v-avatar color="primary">
          <v-icon class="w-full h-full">mdi-account</v-icon>
        </v-avatar>
        <div class="ml-3">
          <h3 class="text-h6">John Doe</h3>
          <p class="text-caption text-medium-emphasis">Software Engineer</p>
        </div>
      </div>
    </v-card-item>

    <v-card-text>
      <v-icon size="18" class="mr-1">mdi-email</v-icon>
      <span>john.doe@example.com</span>
    </v-card-text>
  </v-card>
</template>
