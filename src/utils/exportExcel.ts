import * as XLSX from 'xlsx'
import type { Part } from '@/models/Part'
import { flattenParts } from './exportHelpers'

export function exportToExcel(parts: Part[]) {
  const rows = flattenParts(parts)

  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: ['name', 'price', 'quantity', 'total']
  })

  XLSX.utils.sheet_add_aoa(
    worksheet,
    [['Деталь', 'Цена', 'Количество', 'Стоимость']],
    { origin: 'A1' }
  )

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Детали')

  XLSX.writeFile(workbook, 'car-parts.xlsx')
}
