<script setup lang="ts">
import type { Habit } from '~~/shared/types'

const props = defineProps<{ habit: Habit; habitDays: number }>()
const weeks = computed(() => generateWeeks(props.habitDays))
</script>

<template>
  <div class="flex h-full overflow-hidden rounded-xl" dir="rtl">
    <div class="flex gap-0.5" dir="ltr">
      <div v-for="(week, weekIndex) in weeks" :key="weekIndex" class="flex flex-col gap-0.5">
        <div v-for="(day, dayIndex) in week" :key="dayIndex" :title="formatDate(day.date)" :class="['day', { active: habit.completeDays.includes(day.date) }]" />
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.day {
  @apply flex h-2.5 w-2.5 rounded-sm bg-white/5;

  &.active {
    @apply bg-gradient-to-tr from-sky-300 via-sky-400 to-sky-500 shadow-sm dark:from-sky-400 dark:via-sky-500 dark:to-sky-800 dark:shadow-sky-800;
  }
}
</style>
