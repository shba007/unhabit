<script setup lang="ts">
import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { format, isSameDay, parseISO } from 'date-fns'
import type { Habit } from '~~/shared/types'

const queryCache = useQueryCache()

defineProps<{ habit: Habit }>()

const renderMarkdown = (text: string) => {
  const html = marked.parse(text, { async: false })
  return import.meta.client ? DOMPurify.sanitize(html) : html.replace(/<[^>]*>/g, '')
}

const getCompletionRate = (habit: Habit) => Math.min(100, Math.round((habit.completeDays.length / 40) * 100))

const openHabitModal = ref(false)
const menuOpen = ref(false)
const menuRoot = ref<HTMLElement | null>(null)

onClickOutside(menuRoot, () => {
  menuOpen.value = false
})

// Delete habit
const confirmDeleteModal = ref(false)
const confirmationText = ref('')

const openDeleteConfirmation = () => {
  menuOpen.value = false
  confirmDeleteModal.value = true
}

const closeDeleteConfirmation = () => {
  confirmationText.value = ''
  confirmDeleteModal.value = false
}

const { mutate: deleteHabit } = useMutation({
  mutation: (habit: Habit) => $fetch<Habit>(`/api/habit/${habit.id}`, { method: 'DELETE' }),

  async onSuccess() {
    closeDeleteConfirmation()
    openHabitModal.value = false
    await queryCache.invalidateQueries({ key: ['habits'] })
  },
})

// Edit habit
const editingHabit = ref<number | null>(null)
const edit = ref<{ title: string; description: string }>({ title: '', description: '' })

const editHabit = (habit: Habit) => {
  menuOpen.value = false
  editingHabit.value = habit.id
  edit.value = { title: habit.title, description: habit.description || '' }
}

const { mutate: saveHabit } = useMutation({
  mutation: () =>
    $fetch<Habit>(`/api/habit/${editingHabit.value}`, {
      method: 'PATCH',
      body: {
        title: edit.value.title,
        description: edit.value.description,
      },
    }),

  async onSuccess() {
    await queryCache.invalidateQueries({ key: ['habits'] })
    editingHabit.value = null
  },
})

const cancelEdit = () => {
  editingHabit.value = null
}

const isTodayCompleted = (habit: Habit) => habit.completeDays.some((day) => isSameDay(parseISO(day), new Date()))

const { mutate: toggleTodayCompletion } = useMutation({
  mutation: (habit: Habit) => {
    const isCompletedToday = isTodayCompleted(habit)
    const updatedCompleteDays = isCompletedToday ? habit.completeDays.filter((day) => !isSameDay(parseISO(day), new Date())) : [...habit.completeDays, format(new Date(), 'yyyy-MM-dd')]

    return $fetch<Habit>(`/api/habit/${habit.id}`, {
      method: 'PATCH',
      body: {
        completeDays: updatedCompleteDays,
      },
    })
  },

  async onSuccess(updated) {
    await queryCache.invalidateQueries({ key: ['habits'] })
    if (updated?.completeDays?.some((day) => isSameDay(parseISO(day), new Date()))) {
      startConfettiAnimation()
    }
  },
})
</script>

<template>
  <ContentBox class="mx-4 mb-4 flex cursor-pointer gap-3 bg-neutral-400/5 p-3 transition hover:bg-white/5" @click="openHabitModal = true">
    <div class="flex flex-1 flex-col justify-center gap-1">
      <div class="text-base font-medium text-white">{{ habit.title }}</div>
      <div class="line-clamp-3 text-xs text-white/70" v-html="renderMarkdown(habit.description || '')" />
    </div>
    <HabitHeatmap :habit="habit" :habit-days="49" />
  </ContentBox>

  <BaseModal v-model="openHabitModal" max-width-class="max-w-lg">
    <div class="flex flex-col gap-4">
      <ContentBox class="flex flex-col gap-2.5 bg-white/10 p-2.5 dark:bg-neutral-400/5">
        <div class="flex w-full items-center justify-between gap-2.5 px-0.5 text-white/40">
          <div class="text-xs">
            Completion Rate:
            <strong>{{ getCompletionRate(habit) }}%</strong>
          </div>
          <div class="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <div class="h-full rounded-full bg-sky-400 transition-all" :style="{ width: `${getCompletionRate(habit)}%` }" />
          </div>
          <div class="text-xs">
            Today:
            <strong>{{ isTodayCompleted(habit) ? 'Completed' : 'Pending' }}</strong>
          </div>
        </div>
        <HabitHeatmap :habit="habit" :habit-days="343" />
      </ContentBox>

      <div class="flex flex-col gap-4 px-3 text-white">
        <div class="flex items-center justify-between gap-3">
          <input v-if="editingHabit === habit.id" v-model="edit.title" class="flex-1 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white outline-none focus:bg-white/15" />
          <div v-else class="text-xl font-semibold">{{ habit.title }}</div>
          <div class="flex items-center gap-3">
            <button
              class="button px-2.5 py-1.5 font-semibold outline-none"
              :class="isTodayCompleted(habit) ? 'bg-white/10 hover:bg-white/25' : 'bg-sky-500 hover:bg-sky-400 dark:bg-sky-400 dark:text-sky-950 dark:hover:bg-sky-300'"
              @click="toggleTodayCompletion(habit)">
              <NuxtIcon v-if="!isTodayCompleted(habit)" name="heroicons:check-16-solid" class="h-5 w-5" />
              {{ isTodayCompleted(habit) ? 'Undo' : 'Complete' }}
            </button>

            <div ref="menuRoot" class="relative">
              <button class="button bg-white/10 p-1.5 hover:bg-white/25" aria-label="Habit options" @click="menuOpen = !menuOpen">
                <NuxtIcon name="heroicons:ellipsis-horizontal-20-solid" class="h-5 w-5" />
              </button>
              <Transition name="fade">
                <div v-if="menuOpen" class="dropdown absolute right-0 top-full z-30 min-w-32">
                  <button class="m-1 flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left transition hover:bg-black/30" @click="editHabit(habit)">
                    <NuxtIcon name="heroicons:pencil-square-20-solid" class="h-5 w-5" />
                    <span>Edit</span>
                  </button>
                  <div class="border-b border-white/5" />
                  <button class="m-1 flex cursor-pointer items-center gap-3 rounded-lg p-2 text-left text-red-500 transition hover:bg-red-900/30" @click="openDeleteConfirmation">
                    <NuxtIcon name="heroicons:trash-20-solid" class="h-5 w-5" />
                    <span>Delete</span>
                  </button>
                </div>
              </Transition>
            </div>
          </div>
        </div>

        <ContentBox class="flex flex-col gap-2 bg-white/10 p-4 backdrop-blur-2xl dark:bg-neutral-200/5">
          <div class="text-xs font-medium text-white/50">{{ format(new Date(habit.createdAt), 'MMM d, yyyy') }}</div>
          <textarea v-if="editingHabit === habit.id" v-model="edit.description" rows="4" class="w-full resize-none rounded-xl bg-white/10 p-3 text-sm text-white outline-none focus:bg-white/15" />
          <div v-else class="text-sm text-white/90" v-html="renderMarkdown(habit.description || '')" />
        </ContentBox>

        <div v-if="editingHabit === habit.id" class="flex items-center justify-end gap-2">
          <button class="rounded-full px-3 py-1.5 text-sm text-white/70 transition hover:text-white" @click="cancelEdit">Cancel</button>
          <button class="button bg-sky-400 px-3 py-1.5 font-semibold text-sky-950 hover:bg-sky-300" @click="() => saveHabit()">Save changes</button>
        </div>
      </div>
    </div>
  </BaseModal>

  <BaseModal v-model="confirmDeleteModal" max-width-class="max-w-xs">
    <div class="rounded-2xl border border-white/10 bg-neutral-900/95 p-5 text-white shadow-xl">
      <div class="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <h3 class="text-base font-semibold">Are you sure?</h3>
        <button class="rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white" @click="closeDeleteConfirmation">
          <NuxtIcon name="heroicons:x-mark-20-solid" class="h-5 w-5" />
        </button>
      </div>
      <div class="flex flex-col gap-4">
        <p v-if="habit.completeDays.length >= 1" class="text-sm text-red-400">
          Warning: This habit has been completed for {{ habit.completeDays.length }} {{ habit.completeDays.length === 1 ? 'day' : 'days' }}. Deleting it will remove all progress.
        </p>
        <p class="text-sm text-neutral-400">
          To confirm deletion, please type
          <strong class="text-white">DELETE</strong>
          in the box below.
        </p>
        <input
          v-model="confirmationText"
          placeholder="Type DELETE here..."
          class="w-full rounded-xl border border-red-500/40 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-red-400" />
        <button
          class="w-full rounded-xl bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="confirmationText.toLowerCase() !== 'delete'"
          @click="deleteHabit(habit)">
          I understand, delete this habit
        </button>
      </div>
    </div>
  </BaseModal>
</template>
