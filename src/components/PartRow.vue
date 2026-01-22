<script setup lang="ts">
import { computed } from 'vue'
import { usePartsStore } from '@/stores/parts'
import type { Part } from '@/models/Part'
import { calculateTotal } from '@/utils/calculations'

const props = defineProps<{
  part: Part
  level: number
}>()

const store = usePartsStore()

const total = computed(() => calculateTotal(props.part))

function inc() {
  props.part.quantity++
}

function dec() {
  if (props.part.quantity > 1) {
    props.part.quantity--
  }
}

function remove() {
  store.removePart(store.parts, props.part.id)
}

function edit() {
  const name = prompt('Название детали', props.part.name)
  const price = prompt('Базовая цена', String(props.part.basePrice))

  if (name !== null) props.part.name = name
  if (price !== null) props.part.basePrice = Number(price) || 0
}

function addChild() {
  if (!props.part.children) props.part.children = []

  props.part.children.push({
    id: Date.now(),
    name: 'Новая деталь',
    basePrice: 0,
    quantity: 1,
    children: []
  })
}
</script>

<template>
  <tr>
    <td :style="{ paddingLeft: level * 20 + 'px' }">
      {{ part.name }}
    </td>

    <td>{{ part.basePrice }}</td>

    <td>
      <button @click="dec">−</button>
      {{ part.quantity }}
      <button @click="inc">+</button>
    </td>

    <!-- ВАЖНО: общая стоимость с дочерними -->
    <td>
      {{ total }}
    </td>

    <td>
      <button @click="addChild">➕</button>
      <button @click="edit">✏</button>
      <button @click="remove">🗑</button>
    </td>
  </tr>

  <template v-for="child in part.children" :key="child.id">
    <PartRow
      :part="child"
      :level="level + 1"
    />
  </template>
</template>
