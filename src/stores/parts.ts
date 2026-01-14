import { defineStore } from 'pinia'
import type { Part } from '@/models/Part'

export const usePartsStore = defineStore('parts', {
  state: () => ({
    parts: [
      {
        id: 1,
        name: 'Кузов',
        price: 11000,     // базовая цена
        quantity: 1,
        children: [
          {
            id: 2,
            name: 'Дверь',
            price: 0,
            quantity: 2,
            children: [
              {
                id: 3,
                name: 'Замок',
                price: 5000,
                quantity: 1
              },
              {
                id: 4,
                name: 'Ручка',
                price: 6000,
                quantity: 1
              },
              {
                id: 5,
                name: 'Стекло',
                price: 5000,
                quantity: 0
              },
            ]
          }
        ]
      },
      {
        id: 6,
        name: 'Двигатель',
        price: 12000,    // базовая цена
        quantity: 1,
        children: [
          {
            id: 7,
            name: 'Поршень',
            price: 10000,
            quantity: 5
          },
          {
            id: 8,
            name: 'Кольцо',
            price: 2000,
            quantity: 3
          }
        ]
      }
    ] as Part[]
  })
})
