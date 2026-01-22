export interface Part {
  id: number
  name: string
  basePrice: number
  quantity: number
  children?: Part[]
}
