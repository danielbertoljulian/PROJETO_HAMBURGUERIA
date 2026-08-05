import { Decimal } from 'decimal.js'

/**
 * Calcula o custo de um produto baseado na ficha técnica
 */
export function calculateProductCost(recipeItems: Array<{
  quantity: number
  unitCost: number
}>): number {
  return recipeItems.reduce((total, item) => {
    return total + (item.quantity * item.unitCost)
  }, 0)
}

/**
 * Calcula o lucro bruto unitário
 */
export function calculateGrossProfit(salePrice: number, productCost: number): number {
  return salePrice - productCost
}

/**
 * Calcula a margem bruta em porcentagem
 */
export function calculateGrossMargin(salePrice: number, productCost: number): number {
  if (salePrice === 0) return 0
  const grossProfit = calculateGrossProfit(salePrice, productCost)
  return (grossProfit / salePrice) * 100
}

/**
 * Calcula o food cost em porcentagem
 */
export function calculateFoodCost(salePrice: number, productCost: number): number {
  if (salePrice === 0) return 0
  return (productCost / salePrice) * 100
}

/**
 * Converte quantidade entre unidades
 */
export function convertUnits(
  quantity: number,
  fromUnit: 'gram' | 'milliliter' | 'unit',
  toUnit: 'gram' | 'milliliter' | 'unit',
  conversionFactor?: number
): number {
  if (fromUnit === toUnit) return quantity
  
  // Se tiver fator de conversão, usa ele
  if (conversionFactor) {
    return quantity * conversionFactor
  }
  
  // Conversões padrão (implementar conforme necessidade)
  return quantity
}

/**
 * Formata número decimal para armazenamento no banco
 */
export function formatDecimal(value: number, scale: number = 2): string {
  return value.toFixed(scale)
}

/**
 * Calcula o preço sugerido baseado no food cost desejado
 */
export function calculateSuggestedPrice(productCost: number, targetFoodCost: number): number {
  if (targetFoodCost <= 0 || targetFoodCost >= 100) {
    throw new Error('Food cost deve estar entre 0 e 100')
  }
  return productCost / (targetFoodCost / 100)
}
