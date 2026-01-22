<script setup lang="ts">
import { usePartsStore } from '@/stores/parts'
import PartRow from './PartRow.vue'

const store = usePartsStore()
</script>

<template>
  <table class="parts-table">
    <thead>
      <tr>
        <th>Деталь</th>
        <th>Цена</th>
        <th>Количество</th>
        <th>Стоимость</th>
        <th>Действия</th>
      </tr>
    </thead>

    <tbody>
      <PartRow
        v-for="part in store.parts"
        :key="part.id"
        :part="part"
        :level="0"
      />
    </tbody>
  </table>
</template>

<style scoped>
.parts-table {
  width: 100%;
  border-collapse: collapse;
}

.parts-table th,
.parts-table td {
  border: 2px solid #9ca3af;
  padding: 6px 8px;
}

.parts-table th {
  background: #e5e7eb;
  text-align: left;
}
</style>
