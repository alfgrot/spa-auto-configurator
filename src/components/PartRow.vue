<template>
  <tr>
    <!-- Название -->
    <td :style="{ paddingLeft: `${level * 20}px` }">
      {{ part.name }}
    </td>

    <!-- Цена -->
    <td>{{ price }}</td>

    <!-- Количество (ТОЛЬКО ЧИСЛО) -->
    <td class="text-center">
      {{ part.quantity }}
    </td>

    <!-- Стоимость -->
    <td>{{ total }}</td>

    <!-- Действия -->
    <td class="text-center">
      <button
        class="btn btn-sm btn-outline-success me-1"
        @click="increase"
      >
        +
      </button>

      <button
        class="btn btn-sm btn-outline-danger"
        @click="decrease"
      >
        −
      </button>
    </td>
  </tr>

  <PartRow
    v-for="child in part.children"
    :key="child.id"
    :part="child"
    :level="level + 1"
  />
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { Part } from '@/models/Part'
import { calculatePrice, calculateTotal } from '@/utils/calculations'

export default defineComponent({
  name: 'PartRow',
  props: {
    part: {
      type: Object as () => Part,
      required: true
    },
    level: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const price = computed(() => calculatePrice(props.part))
    const total = computed(() => calculateTotal(props.part))

    function increase() {
      props.part.quantity++
    }

    function decrease() {
      if (props.part.quantity > 0) {
        props.part.quantity--
      }
    }

    return {
      price,
      total,
      increase,
      decrease
    }
  }
})
</script>
