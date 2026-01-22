<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCatalogStore } from '@/stores/catalog'
import { usePartsStore } from '@/stores/parts'
import type { Part } from '@/models/Part'

const catalog = useCatalogStore()
const partsStore = usePartsStore()

const selectedId = ref<number | null>(null)

/* плоский список всех деталей */
function flatten(parts: Part[], result: Part[] = []) {
  for (const p of parts) {
    result.push(p)
    if (p.children) flatten(p.children, result)
  }
  return result
}

const allParts = computed(() =>
  flatten(partsStore.parts)
)

function add(item: { name: string; basePrice: number }) {
  const parent = allParts.value.find(p => p.id === selectedId.value)
  if (!parent) return

  catalog.addToParent(parent, item)
}
</script>

<template>
  <div class="mt-4">
    <h3>Каталог доступных деталей</h3>

    <div class="mb-2">
      <label>Добавить в:</label>
      <select v-model.number="selectedId">
        <option disabled :value="null">Выберите деталь</option>
        <option
          v-for="p in allParts"
          :key="p.id"
          :value="p.id"
        >
          {{ p.name }}
        </option>
      </select>
    </div>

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
          <td>{{ item.basePrice }}</td>
          <td>
            <button
              class="btn btn-sm btn-primary"
              :disabled="!selectedId"
              @click="add(item)"
            >
              Добавить
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
