import * as XLSX from 'xlsx'
import type { Part } from '@/models/Part'
import { flattenParts } from './exportHelpers'

interface ExcelRow {
  name: string
  basePrice: number
  quantity: number
  total: number
}

export function exportToExcel(parts: Part[]) {
  const rows: ExcelRow[] = flattenParts(parts)

  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: ['name', 'basePrice', 'quantity', 'total'],
    skipHeader: true
  })

  // Читаемые заголовки
  XLSX.utils.sheet_add_aoa(
    worksheet,
    [['Деталь', 'Цена', 'Количество', 'Стоимость']],
    { origin: 'A1' }
  )

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Конфигурация')

  XLSX.writeFile(workbook, 'auto-configurator.xlsx')
}
