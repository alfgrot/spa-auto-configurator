<template>
  <div class="page-wrapper d-flex justify-content-center">
    <div style="width: 100%; max-width: 1200px;">
      <div class="app-container">
        <!-- Шапка -->
        <div class="app-header">
          <div class="app-brand">AUTO CONFIGURATOR</div>
          <div class="app-subtitle">
            Конфигурация автомобиля и расчёт стоимости деталей
          </div>
        </div>

        <!-- Кнопки -->
        <div class="mb-3 text-center">
          <button class="btn btn-primary me-2" @click="exportExcel">
            Экспорт в Excel
          </button>
          <button class="btn btn-secondary" @click="exportPdf">
            Экспорт в PDF
          </button>
        </div>

        <!-- Таблица -->
        <PartsTable />

        <!-- Каталог -->
        <PartsCatalog />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PartsTable from '@/components/PartsTable.vue'
import PartsCatalog from '@/components/PartsCatalog.vue'
import { usePartsStore } from '@/stores/parts'
import { exportToExcel } from '@/utils/exportExcel'
import { exportToPDF } from '@/utils/exportPdf'


const store = usePartsStore()

function exportExcel() {
  exportToExcel(store.parts)
}

function exportPdf() {
  exportToPDF(store.parts)
}
</script>
