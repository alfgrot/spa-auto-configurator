import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Part } from '@/models/Part'
import { flattenParts } from './exportHelpers'

export function exportToPDF(parts: Part[]) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  })

  doc.setFontSize(14)
  doc.text('Конфигурация автомобиля', 40, 40)

  const rows = flattenParts(parts).map(item => [
    item.name,
    item.basePrice.toString(),
    item.quantity.toString(),
    item.total.toString()
  ])

  autoTable(doc, {
    startY: 60,
    head: [['Деталь', 'Цена', 'Количество', 'Стоимость']],
    body: rows,
    styles: {
      fontSize: 10,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: 255
    },
    columnStyles: {
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' }
    }
  })

  doc.save('car-parts.pdf')
}
