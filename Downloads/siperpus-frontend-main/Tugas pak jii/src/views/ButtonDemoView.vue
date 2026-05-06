<!-- Button Demo View - Contoh penggunaan komponen Button shadcn-vue -->
<template>
  <div class="demo-button p-8 space-y-8">
    <h1 class="text-2xl font-bold mb-6">Demo Komponen Button shadcn-vue</h1>

    <!-- Variant default: primary biru -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Variant Default (Primary)</h2>
      <Button>Tambah Buku</Button>
    </div>

    <!-- Variant secondary: abu-abu -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Variant Secondary</h2>
      <Button variant="secondary">Batal</Button>
    </div>

    <!-- Variant destructive: merah untuk aksi berbahaya -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Variant Destructive</h2>
      <Button variant="destructive">Hapus Buku</Button>
    </div>

    <!-- Variant outline: border saja -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Variant Outline</h2>
      <Button variant="outline">Detail</Button>
    </div>

    <!-- Variant ghost: transparan -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Variant Ghost</h2>
      <Button variant="ghost">Lihat Semua</Button>
    </div>

    <!-- Size: sm, default, lg -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Ukuran Button</h2>
      <div class="flex gap-4 items-center">
        <Button size="sm">Kecil</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Besar</Button>
      </div>
    </div>

    <!-- Dengan icon (menggunakan lucide-vue-next) -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Button dengan Icon</h2>
      <Button>
        <PlusIcon class="mr-2 h-4 w-4" />
        Tambah Buku
      </Button>
    </div>

    <!-- Disabled state -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Button Disabled</h2>
      <Button disabled>Tidak Tersedia</Button>
    </div>

    <!-- Loading state dengan spinner kustom -->
    <div class="space-y-2">
      <h2 class="text-lg font-semibold">Button Loading</h2>
      <Button :disabled="isLoading" @click="toggleLoading">
        <LoaderCircle v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
        {{ isLoading ? 'Menyimpan...' : 'Simpan' }}
      </Button>
    </div>

    <!-- Modul info -->
    <div class="mt-8 p-4 bg-muted rounded-lg">
      <p class="text-sm text-muted-foreground">
        Modul Praktikum — Vue.js 3 + Express.js + MariaDB | SiPerpus Bab 3 — shadcn-vue, Component Architecture & UI Library | Hlm. 7
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { PlusIcon, LoaderCircle } from 'lucide-vue-next'

const isLoading = ref(false)

const toggleLoading = () => {
  isLoading.value = !isLoading.value
}
</script>