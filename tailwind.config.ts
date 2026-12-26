import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: ['app/components/**/*.{vue,js,ts}', 'app/layouts/**/*.vue', 'app/pages/**/*.vue', 'app/app.vue', 'app/error.vue', 'app/composables/**/*.{js,ts}'],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
