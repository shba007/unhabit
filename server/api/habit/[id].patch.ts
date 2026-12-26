import { and, eq } from 'drizzle-orm'
import * as z from 'zod'
import { habitUpdateSchema } from '~~/shared/types/habit'

const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
})

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { id } = await getValidatedRouterParams(event, paramsSchema.parse)
  const { title, description, completeDays } = await readValidatedBody(event, habitUpdateSchema.parse)

  const updatedFields: Partial<{ title: string; description: string; completeDays: string[] }> = {}
  if (title !== undefined) updatedFields.title = title
  if (description !== undefined) updatedFields.description = description
  if (completeDays !== undefined) updatedFields.completeDays = completeDays

  const [habit] = await useDB()
    .update(tables.habitsTable)
    .set(updatedFields)
    .where(and(eq(tables.habitsTable.id, id), eq(tables.habitsTable.userId, user.id)))
    .returning()

  if (!habit) {
    throw createError({ statusCode: 404, statusMessage: 'Habit not found' })
  }

  return habit
})
