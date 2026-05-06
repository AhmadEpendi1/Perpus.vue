<template>
  <div class="container mx-auto p-8 space-y-6">
    <h1 class="text-3xl font-bold text-primary">
      Test shadcn-vue ✓
    </h1>

    <p class="text-muted-foreground">
      Kalau ini biru dan tombol tampil → berhasil
    </p>

    <!-- Button -->
    <div class="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Hapus</Button>
      <Button variant="ghost">Ghost</Button>
    </div>

    <!-- Card -->
    <Card class="max-w-sm">
      <CardHeader>
        <CardTitle>Card Test</CardTitle>
        <CardDescription>Card jalan</CardDescription>
      </CardHeader>

      <CardContent>
        <p class="text-sm text-muted-foreground">
          Tailwind bekerja
        </p>
      </CardContent>
    </Card>

    <!-- Badge -->
    <div class="flex gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Error</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  </div>
</template>

<script setup>
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
</script>