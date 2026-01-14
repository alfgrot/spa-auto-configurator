import type { Part } from '@/models/Part'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { calculatePrice, calculateTotal } from './calculations'

function flattenParts(
  parts: Part[],
  level = 0,
  result: any[] = []
) {
  for (const part of parts) {
    result.push({
      Деталь: `${'—'.repeat(level)} ${part.name}`,
      Цена: calculatePrice(part),
      Количество: part.quantity,
      Стоимость: calculateTotal(part)
    })

    if (part.children) {
      flattenParts(part.children, level + 1, result)
    }
  }

  return result
}

export function exportToExcel(parts: Part[]) {
  const data = flattenParts(parts)
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Детали')
  XLSX.writeFile(workbook, 'car-parts.xlsx')
}

export function exportToPDF(parts: Part[]) {
  const doc = new jsPDF()

  autoTable(doc, {
    head: [['Деталь', 'Цена', 'Количество', 'Стоимость']],
    body: flattenParts(parts).map(row => [
      row.Деталь,
      row.Цена,
      row.Количество,
      row.Стоимость
    ])
  })

  doc.save('car-parts.pdf')
}
