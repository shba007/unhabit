import * as z from 'zod'

export const habitCreateSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(100, 'Title cannot exceed 100 characters'),
  description: z.string().trim().min(1, 'Description is required').max(1000, 'Description cannot exceed 1000 characters'),
})

export const habitUpdateSchema = z
  .object({
    title: z.string().trim().min(1, 'Title is required').max(100, 'Title cannot exceed 100 characters').optional(),
    description: z.string().trim().max(1000, 'Description cannot exceed 1000 characters').optional(),
    completeDays: z
      .array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (expected YYYY-MM-DD)'))
      .transform((days) => [...new Set(days)])
      .optional(),
  })
  .refine((data) => Object.values(data).some((v) => v !== undefined), {
    message: 'At least one field must be provided to update',
  })

export type HabitCreateInput = z.infer<typeof habitCreateSchema>
export type HabitUpdateInput = z.infer<typeof habitUpdateSchema>
