<script setup lang="ts">
const createHabitModal = ref(false)
</script>

<template>
  <div class="absolute right-5 top-5 flex gap-3">
    <button class="button bg-white/20 py-1.5 pl-2 pr-2.5 hover:bg-white/25" @click="createHabitModal = true">
      <NuxtIcon name="heroicons:plus-16-solid" class="h-5 w-5" />
      Create
    </button>
    <AppDropdown />
  </div>
  <BaseModal v-model="createHabitModal" max-width-class="max-w-sm">
    <HabitForm @habit-added="createHabitModal = false" />
  </BaseModal>
</template>
