import type { Part } from '@/models/Part'

/**
 * Общая стоимость детали:
 * (базовая цена × количество)
 * + стоимость всех дочерних элементов
 */
export function calculateTotal(part: Part): number {
  const base =
    Number(part.basePrice) * Number(part.quantity)

  const childrenTotal =
    part.children?.reduce((sum, child) => {
      return sum + calculateTotal(child)
    }, 0) ?? 0

  return base + childrenTotal
}
