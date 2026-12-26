import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  test: {
    exclude: ['**/node_modules/**', '**/.git/**', '**/test/load.test.ts'],
  },
})
