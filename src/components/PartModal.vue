<template>
  <div class="modal-backdrop">
    <div class="modal-card">
      <h4>Редактирование детали</h4>

      <label>Название</label>
      <input v-model="local.name" />

      <label>Базовая цена</label>
      <input
        type="number"
        v-model.number="local.basePrice"
        min="0"
      />

      <label>Количество</label>
      <input
        type="number"
        v-model.number="local.quantity"
        min="0"
      />

      <div class="actions">
        <button @click="$emit('close')">Отмена</button>
        <button @click="save">Сохранить</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { Part } from '@/models/Part'

const props = defineProps<{ part: Part }>()
const emit = defineEmits<{
  (e: 'save', part: Part): void
  (e: 'close'): void
}>()

// безопасная копия, включая children
const local = reactive<Part>({
  id: props.part.id,
  name: props.part.name,
  basePrice: Number(props.part.basePrice) || 0,
  quantity: Number(props.part.quantity) || 0,
  children: props.part.children
    ? JSON.parse(JSON.stringify(props.part.children))
    : []
})

function save() {
  // финальная защита от NaN
  local.basePrice = Number(local.basePrice) || 0
  local.quantity = Number(local.quantity) || 0

  emit('save', local)
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-card {
  background: #fff;
  padding: 20px;
  width: 320px;
  border-radius: 8px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
}

.modal-card h4 {
  margin-bottom: 12px;
}

.modal-card label {
  display: block;
  margin-top: 10px;
  font-size: 14px;
}

.modal-card input {
  width: 100%;
  padding: 6px;
  margin-top: 4px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}
</style>
