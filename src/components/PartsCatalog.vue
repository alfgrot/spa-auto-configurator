<template>
  <div class="mt-4">
    <h3 class="catalog-title">Каталог доступных деталей</h3>

    <table class="table table-sm">
      <thead>
        <tr>
          <th>Деталь</th>
          <th>Цена</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in catalog.catalog" :key="item.name">
          <td>{{ item.name }}</td>
          <td>{{ item.price }}</td>
          <td>
            <button class="btn btn-sm btn-primary" @click="add(item)">
              Добавить
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { useCatalogStore } from '@/stores/catalog'
import { usePartsStore } from '@/stores/parts'

const catalog = useCatalogStore()
const parts = usePartsStore()

function add(item: { name: string; price: number }) {
  // пример: добавляем в первую дверь
  const door = parts.parts[0].children?.[0]
  if (door) {
    catalog.addToParent(door, item)
  }
}
</script>
