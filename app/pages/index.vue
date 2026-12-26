<script setup lang="ts">
import type { Habit } from '~~/shared/types'

const title = 'UnHabit'
const description = 'A minimalistic habit tracker application to track and manage your daily habits with ease'

const {
  public: { siteUrl },
} = useRuntimeConfig()
const imageUrl = `${siteUrl}/preview/landing.png`

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  ogImage: imageUrl,
  twitterImage: imageUrl,
  ogUrl: siteUrl,
})

const { user, loggedIn } = useUserSession()
const requestFetch = useRequestFetch()

const { data: habits } = useQuery({
  key: ['habits'],
  query: () => requestFetch<Habit[]>('/api/habit'),
  enabled: computed(() => loggedIn.value),
})

const emptyHabits = computed(() => habits.value?.length === 0)
</script>

<template>
  <AppContainer>
    <Transition name="fade" mode="out-in">
      <AppCard v-if="user">
        <div class="relative z-10">
          <ProfileHeader />
          <div class="scrollable-card max-h-[calc(100vh-18.875rem)] overflow-y-auto">
            <HabitCard v-for="habit in habits" :key="habit.id" :habit="habit" />
          </div>
          <EmptyHabits v-if="emptyHabits" />
        </div>
      </AppCard>
      <AppCard v-else class="items-start justify-center gap-7 p-6">
        <div class="relative z-10 flex w-5/6 flex-col gap-5">
          <img class="h-12 w-12" src="/logo.png" alt="UnHabit logo" />
          <div class="text-lg font-medium">Habit Tracker</div>
          <div class="text-3xl font-medium">
            An efficient tool to
            <span class="text-sky-400">track</span>
            and manage your
            <span class="text-sky-400">daily habits</span>
          </div>
        </div>
        <!-- eslint-disable-next-line link-checker/valid-route -->
        <a href="/auth/google" class="button bg-white/20 px-2.5 py-2 hover:bg-white/30">
          <NuxtIcon name="simple-icons:google" class="h-5 w-5" />
          Continue with Google
        </a>
      </AppCard>
    </Transition>
    <AppFooter />
  </AppContainer>
</template>
