export interface Day {
  date: string
}

export type Week = Day[]

export interface Habit {
  id: number
  userId: string
  title: string
  description: string | null
  completeDays: string[]
  createdAt: string | Date
}
