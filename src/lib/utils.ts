import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a number for UI display.
 * - abbreviate: 1_234 -> 1.23k, 1_234_567 -> 1.23M, 1_234_000_000 -> 1.23B
 * - decimals: fixed maximum decimals to show
 */
export function formatNumber(
  value: number,
  opts: { abbreviate?: boolean; decimals?: number } = {}
) {
  const { abbreviate = false, decimals = 2 } = opts
  if (!abbreviate) {
    return value.toLocaleString(undefined, {
      maximumFractionDigits: decimals,
      minimumFractionDigits: value % 1 === 0 ? 0 : Math.min(decimals, 2),
    })
  }

  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  const format = (n: number) =>
    n.toLocaleString(undefined, { maximumFractionDigits: decimals })

  if (abs >= 1_000_000_000) return `${sign}${format(abs / 1_000_000_000)}B`
  if (abs >= 1_000_000) return `${sign}${format(abs / 1_000_000)}M`
  if (abs >= 1_000) return `${sign}${format(abs / 1_000)}k`
  return format(value)
}
