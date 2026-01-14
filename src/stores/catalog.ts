import { defineStore } from 'pinia'
import type { Part } from '@/models/Part'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    catalog: [
      { name: 'Стекло', price: 3000 },
      { name: 'Замок', price: 5000 },
      { name: 'Ручка', price: 6000 },
      { name: 'Поршень', price: 10000 },
      { name: 'Кольцо', price: 2000 }
    ]
  }),

  actions: {
    addToParent(parent: Part, item: { name: string; price: number }) {
      if (!parent.children) parent.children = []

      const existing = parent.children.find(c => c.name === item.name)

      if (existing) {
        existing.quantity++
      } else {
        parent.children.push({
          id: Date.now(),
          name: item.name,
          price: item.price,
          quantity: 1
        })
      }
    }
  }
})
