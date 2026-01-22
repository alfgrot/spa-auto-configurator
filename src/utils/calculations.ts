import type { Part } from '@/models/Part'

/**
 * Считает полную стоимость детали с учётом:
 * - базовой цены
 * - количества
 * - всех дочерних элементов (рекурсивно)
 */
export function calculateTotal(part: Part): number {
  const basePrice = Number(part.basePrice) || 0
  const quantity = Number(part.quantity) || 0

  // стоимость текущей детали
  let total = basePrice * quantity

  // добавляем стоимость дочерних элементов
  if (part.children && part.children.length > 0) {
    const childrenTotal = part.children.reduce((sum, child) => {
      return sum + calculateTotal(child)
    }, 0)

    total += childrenTotal
  }

  return total
}
