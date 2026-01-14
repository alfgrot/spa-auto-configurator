import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Part } from '@/models/Part'
import { flattenParts } from './exportHelpers'

export function exportToPDF(parts: Part[]) {
  const doc = new jsPDF()

  // Подключаем Unicode-шрифт
  doc.addFont('/fonts/Roboto-Regular.ttf', 'Roboto', 'normal')
  doc.setFont('Roboto')

  const rows = flattenParts(parts).map(item => [
    item.name,
    item.price.toString(),
    item.quantity.toString(),
    item.total.toString()
  ])

  autoTable(doc, {
    head: [['Деталь', 'Цена', 'Количество', 'Стоимость']],
    body: rows,
    styles: {
      font: 'Roboto',
      fontSize: 10
    },
    headStyles: {
      fillColor: [37, 99, 235]
    }
  })

  doc.save('car-parts.pdf')
}
