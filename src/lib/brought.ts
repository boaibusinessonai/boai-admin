import { formatNumber } from './format'

// INCENT-1: customers an owner's businesses brought onto the app, and the Customers list's sort on that column.

export type Brought = { month: number; total: number }
export type BroughtSort = 'brought_month' | 'brought' | undefined

/** The column's header tap: newest accounts → most this month → most in all → newest. */
export const nextBroughtSort = (sort: BroughtSort): BroughtSort => (!sort ? 'brought_month' : sort === 'brought_month' ? 'brought' : undefined)

export const broughtHead = (sort: BroughtSort) => (sort === 'brought_month' ? 'Brought to app ▼ this month' : sort === 'brought' ? 'Brought to app ▼ in all' : 'Brought to app')

export const broughtWords = (brought: Brought) => `${formatNumber(brought.month)} this month · ${formatNumber(brought.total)} in all`
