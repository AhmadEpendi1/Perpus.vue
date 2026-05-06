<!-- src/App.vue -->
<template>
  <div id="app">
    <!-- ✅ Pakai AppHeader -->
    <AppHeader />

    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<style>
/* Tetap boleh simpan global style di sini */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
  background: #F8FAFC;
  color: #1E293B;
  line-height: 1.6;
}

#app { min-height: 100vh; }
</style>