import type { Part } from '@/models/Part'
import { calculateTotal } from './calculations'

export interface ExcelRow {
  name: string
  basePrice: number
  quantity: number
  total: number
}

/**
 * Преобразует дерево деталей в плоский список
 * для экспорта в Excel / PDF
 */
export function flattenParts(
  parts: Part[],
  level = 0
): ExcelRow[] {
  let result: ExcelRow[] = []

  for (const part of parts) {
    result.push({
      name: ' '.repeat(level * 2) + part.name,
      basePrice: part.basePrice,
      quantity: part.quantity,
      total: calculateTotal(part)
    })

    if (part.children && part.children.length > 0) {
      result = result.concat(
        flattenParts(part.children, level + 1)
      )
    }
  }

  return result
}
