import type { Part } from '@/models/Part'
import { calculatePrice, calculateTotal } from './calculations'

export function flattenParts(
  parts: Part[],
  level = 0
): Array<{
  name: string
  price: number
  quantity: number
  total: number
}> {
  let result: any[] = []

  for (const part of parts) {
    result.push({
      name: `${'— '.repeat(level)}${part.name}`,
      price: calculatePrice(part),
      quantity: part.quantity,
      total: calculateTotal(part)
    })

    if (part.children && part.children.length > 0) {
      result = result.concat(flattenParts(part.children, level + 1))
    }
  }

  return result
}
