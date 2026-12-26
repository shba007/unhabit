import { habitCreateSchema } from '~~/shared/types/habit'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { title, description } = await readValidatedBody(event, habitCreateSchema.parse)

  const [habit] = await useDB()
    .insert(tables.habitsTable)
    .values({
      userId: user.id,
      title,
      description,
      createdAt: new Date(),
    })
    .returning()

  return habit
})
