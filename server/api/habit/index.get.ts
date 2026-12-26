import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)

  return useDB().select().from(tables.habitsTable).where(eq(tables.habitsTable.userId, user.id))
})
