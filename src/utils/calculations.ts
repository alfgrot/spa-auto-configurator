import type { Part } from '@/models/Part'

export function calculatePrice(part: Part): number {
  const basePrice = part.price ?? 0

  if (part.children && part.children.length > 0) {
    const childrenSum = part.children.reduce((sum, child) => {
      return sum + calculateTotal(child)
    }, 0)

    return basePrice + childrenSum
  }

  return basePrice
}

export function calculateTotal(part: Part): number {
  return calculatePrice(part) * part.quantity
}
