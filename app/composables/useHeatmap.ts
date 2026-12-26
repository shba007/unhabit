import { format, isThisYear, parseISO, subDays } from 'date-fns'
import type { Day, Week } from '~~/shared/types'

export const generateWeeks = (daysCount = 49): Week[] => {
  const days: Day[] = Array.from({ length: daysCount }, (_, i) => {
    const date = subDays(new Date(), daysCount - 1 - i)
    return { date: format(date, 'yyyy-MM-dd') }
  })

  const weeks: Week[] = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  return weeks
}

export const formatDate = (date: string): string => {
  const parsed = parseISO(date)
  return isThisYear(parsed) ? format(parsed, 'MMMM d') : format(parsed, 'MMMM d, yyyy')
}
