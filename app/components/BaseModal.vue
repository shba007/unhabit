<script setup lang="ts">
defineProps<{
  modelValue: boolean
  maxWidthClass?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const close = () => emit('update:modelValue', false)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center bg-white/5 p-4 backdrop-blur-2xl dark:bg-black/60" @click.self="close">
        <div class="w-full" :class="maxWidthClass || 'max-w-md'">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
