<script setup lang="ts">
const { user } = useUserSession()
</script>

<template>
  <div class="flex flex-col gap-3">
    <img v-if="user?.avatar_url" :src="user.avatar_url" :alt="user.name" class="h-16 w-16 rounded-full object-cover ring-1 ring-white/10" />
    <div v-else class="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-xl font-medium">
      {{ user?.name?.charAt(0)?.toUpperCase() || '?' }}
    </div>
    <div class="flex flex-col gap-1">
      <div class="text-xl font-medium">{{ user?.name }}</div>
      <div class="text-xs text-white/40">{{ user?.email }}</div>
    </div>
  </div>
</template>
