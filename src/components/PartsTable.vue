<template>
  <table class="table table-bordered">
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

<script setup lang="ts">
import { usePartsStore } from '@/stores/parts'
import PartRow from './PartRow.vue'

const store = usePartsStore()
</script>
