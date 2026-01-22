import { defineStore } from 'pinia'
import type { Part } from '@/models/Part'

interface CatalogItem {
  name: string
  basePrice: number
}

let catalogId = 5000

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    catalog: [
      { name: 'Стекло', basePrice: 3000 },
      { name: 'Замок', basePrice: 5000 },
      { name: 'Ручка', basePrice: 6000 },
      { name: 'Поршень', basePrice: 10000 },
      { name: 'Кольцо', basePrice: 2000 }
    ] as CatalogItem[]
  }),

  actions: {
    addToParent(parent: Part, item: CatalogItem) {
      if (!parent.children) {
        parent.children = []
      }

      const existing = parent.children.find(
        c => c.name === item.name
      )

      if (existing) {
        existing.quantity = Number(existing.quantity) + 1
      } else {
        parent.children.push({
          id: ++catalogId,
          name: item.name,
          basePrice: item.basePrice,
          quantity: 1,
          children: []
        })
      }
    }
  }
})
