import { defineStore } from 'pinia'
import type { Part } from '@/models/Part'

let id = 1

export const usePartsStore = defineStore('parts', {
  state: () => ({
    parts: [
      {
        id: id++,
        name: 'Кузов',
        basePrice: 11000,
        quantity: 1,
        children: [
          {
            id: id++,
            name: 'Двери',
            basePrice: 11000,
            quantity: 3,
            children: [
              {
                id: id++,
                name: 'Замок',
                basePrice: 5000,
                quantity: 4,
                children: []
              },
              {
                id: id++,
                name: 'Ручка',
                basePrice: 6000,
                quantity: 6,
                children: []
              }
            ]
          }
        ]
      },
      {
        id: id++,
        name: 'Двигатель',
        basePrice: 12000,
        quantity: 1,
        children: [
          {
            id: id++,
            name: 'Поршни',
            basePrice: 10000,
            quantity: 5,
            children: []
          },
          {
            id: id++,
            name: 'Кольца',
            basePrice: 2000,
            quantity: 3,
            children: []
          }
        ]
      }
    ] as Part[]
  }),

  actions: {
    removePart(parts: Part[], id: number): boolean {
      const index = parts.findIndex(p => p.id === id)
      if (index !== -1) {
        parts.splice(index, 1)
        return true
      }

      for (const p of parts) {
        if (p.children && this.removePart(p.children, id)) {
          return true
        }
      }

      return false
    }
  }
})
