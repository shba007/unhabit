<script setup lang="ts">
import { habitCreateSchema, type HabitCreateInput } from '~~/shared/types/habit'
import type { Habit } from '~~/shared/types'

const formState = reactive<HabitCreateInput>({
  title: '',
  description: '',
})

const errors = reactive<{ title?: string; description?: string; submit?: string }>({})

const queryCache = useQueryCache()
const emit = defineEmits<{
  habitAdded: []
}>()

const { mutate: addHabit, isLoading } = useMutation({
  mutation: (data: HabitCreateInput) =>
    $fetch<Habit>('/api/habit', {
      method: 'POST',
      body: data,
    }),

  async onSuccess() {
    formState.title = ''
    formState.description = ''
    errors.submit = undefined
    await queryCache.invalidateQueries({ key: ['habits'] })
    emit('habitAdded')
  },

  onError() {
    errors.submit = 'Failed to create habit. Please try again.'
  },
})

function onSubmit() {
  errors.title = undefined
  errors.description = undefined
  errors.submit = undefined

  const result = habitCreateSchema.safeParse(formState)
  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors
    errors.title = fieldErrors.title?.[0]
    errors.description = fieldErrors.description?.[0]
    return
  }

  addHabit(result.data)
}
</script>

<template>
  <div class="rounded-3xl bg-neutral-900/90 p-8 text-white backdrop-blur-2xl">
    <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
      <div class="flex flex-col gap-1">
        <div class="input-container">
          <input v-model="formState.title" placeholder="Title..." />
        </div>
        <p v-if="errors.title" class="px-2 text-xs text-red-400">{{ errors.title }}</p>
      </div>
      <div class="flex flex-col gap-1">
        <div class="input-container">
          <textarea v-model="formState.description" rows="5" placeholder="Description (Markdown supported)..." />
        </div>
        <p v-if="errors.description" class="px-2 text-xs text-red-400">{{ errors.description }}</p>
      </div>
      <p v-if="errors.submit" class="px-2 text-xs text-red-400">{{ errors.submit }}</p>
      <button type="submit" :disabled="isLoading" class="button bg-sky-400 px-2.5 py-3 font-semibold text-sky-950 outline-none hover:bg-sky-300 disabled:opacity-50">
        {{ isLoading ? 'Adding...' : 'Add Habit' }}
      </button>
    </form>
  </div>
</template>

<style lang="postcss" scoped>
.input-container {
  @apply relative flex w-full items-center;
}

input,
textarea {
  box-shadow:
    inset 0.5px 0.5px 1px 0px rgba(255, 255, 255, 0.1),
    inset -0.5px -0.5px 1px 0px rgba(0, 0, 0, 0.1),
    rgba(0, 0, 0, 0.2) 0px 3px 10px -5px;
  @apply w-full rounded-2xl bg-white/10 p-4 outline-none transition-all placeholder:text-white/35;

  &:focus {
    @apply bg-white/15;
  }
}

textarea {
  resize: none;
}
</style>
