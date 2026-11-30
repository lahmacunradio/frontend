// The schedule repeats every 4 weeks: week index 0..3 (arcsi's `week` values).
// Each show's `week` array lists the indexes it airs in. Letters are display only, see getWeekLetter.
// Plain module, not a Nuxt plugin: import it directly, don't register it in nuxt.config.js.

import { getBudapestDate } from './budapestTime.js'
import { getIsoWeek } from './calendarDate.js'

const WEEKS_IN_CYCLE = 4

// Index = ISO week number % 4, the same formula arcsi uses (`week % 4`, playout defaults to the
// current ISO week). Confirmed by admins 2026-10-19. Not a continuous cycle: in 53-week years
// W53 and the next W01 are both 1. Copied as-is so the site matches what airs.
export function getWeekIndex (isoDate) {
  return getIsoWeek(isoDate).week % WEEKS_IN_CYCLE
}

// Letter shown for a week index: 1 -> 'A', 2 -> 'B', 3 -> 'C', 0 -> 'D', so ISO week 1 is A
// (decided by Endre, 2026-11-30). Display only: filtering always uses the index.
const WEEK_LETTERS = ['D', 'A', 'B', 'C']

export function getWeekLetter (weekIndex) {
  return WEEK_LETTERS[weekIndex]
}

// Week index of `date` in Budapest: rolls over at Budapest midnight Sunday -> Monday.
export function getCurrentWeekIndex (date = new Date()) {
  return getWeekIndex(getBudapestDate(date))
}

// Shows airing in the given week. Shows without a `week` array are dropped.
export function filterShowsForWeek (shows, weekIndex) {
  return shows.filter(show => show.week?.includes(weekIndex))
}
