import { and, eq } from 'drizzle-orm'
import * as z from 'zod'

const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
})

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)

  const [deletedHabit] = await useDB()
    .delete(tables.habitsTable)
    .where(and(eq(tables.habitsTable.id, id), eq(tables.habitsTable.userId, user.id)))
    .returning()

  if (!deletedHabit) {
    throw createError({ statusCode: 404, statusMessage: 'Habit not found' })
  }

  return deletedHabit
})
