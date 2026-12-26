<script setup lang="ts">
const { clear } = useUserSession()
const colorMode = useColorMode()
const open = ref(false)
const root = ref<HTMLElement | null>(null)

onClickOutside(root, () => {
  open.value = false
})

const isDarkMode = computed({
  get: () => colorMode.preference === 'dark',
  set: () => {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  },
})
</script>

<template>
  <div ref="root" class="relative">
    <button class="button bg-white/20 p-1.5 hover:bg-white/25" aria-label="Settings" @click="open = !open">
      <NuxtIcon name="heroicons:cog-8-tooth" class="h-5 w-5" />
    </button>
    <Transition name="fade">
      <div v-if="open" class="dropdown absolute right-0 top-full z-30 min-w-36">
        <button class="m-1 flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left transition hover:bg-black/30" @click="isDarkMode = !isDarkMode">
          <NuxtIcon :name="colorMode.preference === 'dark' || colorMode.preference === 'system' ? 'heroicons:moon' : 'heroicons:sun'" class="h-5 w-5" />
          <span>Dark mode</span>
        </button>
        <div class="border-b border-white/5" />
        <button class="m-1 flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left transition hover:bg-black/30" @click="clear()">
          <NuxtIcon name="heroicons:arrow-right-on-rectangle-20-solid" class="h-5 w-5" />
          <span>Sign out</span>
        </button>
      </div>
    </Transition>
  </div>
</template>
