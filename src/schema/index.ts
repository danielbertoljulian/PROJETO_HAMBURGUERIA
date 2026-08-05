import { pgTable, text, timestamp, uuid, integer, decimal, boolean, pgEnum } from 'drizzle-orm/pg-core'

// Enums
export const roleEnum = pgEnum('role', ['owner', 'attendant', 'kitchen'])
export const unitEnum = pgEnum('unit', ['unit', 'gram', 'milliliter'])
export const orderStatusEnum = pgEnum('order_status', [
  'awaiting_whatsapp',
  'confirmed',
  'preparing',
  'ready',
  'dispatched',
  'completed',
  'cancelled'
])
export const movementTypeEnum = pgEnum('movement_type', [
  'entry',
  'exit',
  'loss',
  'expiration',
  'internal_consumption',
  'adjustment',
  'refund'
])

// Users e Roles
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  role: roleEnum('role').notNull().default('attendant'),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Funcionários
export const employees = pgTable('employees', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  name: text('name').notNull(),
  phone: text('phone'),
  position: text('position'),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Fornecedores
export const suppliers = pgTable('suppliers', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  cnpj: text('cnpj'),
  phone: text('phone'),
  email: text('email'),
  address: text('address'),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Insumos
export const ingredients = pgTable('ingredients', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  unit: unitEnum('unit').notNull(),
  minStock: decimal('min_stock', { precision: 10, scale: 3 }).notNull().default('0'),
  standardValidityDays: integer('standard_validity_days'),
  avgCost: decimal('avg_cost', { precision: 12, scale: 4 }).notNull().default('0'),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Vínculo Fornecedor-Insumo
export const supplierItems = pgTable('supplier_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  supplierId: uuid('supplier_id').notNull().references(() => suppliers.id),
  ingredientId: uuid('ingredient_id').notNull().references(() => ingredients.id),
  productCode: text('product_code'),
  description: text('description'),
  brand: text('brand'),
  packagingUnit: unitEnum('packaging_unit').notNull(),
  packagingQuantity: decimal('packaging_quantity', { precision: 10, scale: 3 }).notNull(),
  conversionFactor: decimal('conversion_factor', { precision: 10, scale: 6 }).notNull(),
  lastPrice: decimal('last_price', { precision: 12, scale: 4 }),
  deliveryDays: integer('delivery_days'),
  paymentTerms: text('payment_terms'),
  preferred: boolean('preferred').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Documentos Fiscais
export const fiscalDocuments = pgTable('fiscal_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  documentNumber: text('document_number').notNull(),
  series: text('series'),
  supplierId: uuid('supplier_id').notNull().references(() => suppliers.id),
  issueDate: timestamp('issue_date').notNull(),
  totalValue: decimal('total_value', { precision: 12, scale: 2 }).notNull(),
  xmlPath: text('xml_path'),
  pdfPath: text('pdf_path'),
  imagePath: text('image_path'),
  extractionData: text('extraction_data'), // JSON com dados extraídos
  confidenceScore: decimal('confidence_score', { precision: 5, scale: 4 }),
  status: text('status').notNull().default('pending'), // pending, reviewing, confirmed, rejected
  reviewedBy: uuid('reviewed_by').references(() => users.id),
  reviewedAt: timestamp('reviewed_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Itens de Documento Fiscal
export const fiscalDocumentItems = pgTable('fiscal_document_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  fiscalDocumentId: uuid('fiscal_document_id').notNull().references(() => fiscalDocuments.id),
  ingredientId: uuid('ingredient_id').references(() => ingredients.id),
  itemCode: text('item_code').notNull(),
  description: text('description').notNull(),
  quantity: decimal('quantity', { precision: 10, scale: 3 }).notNull(),
  unit: text('unit').notNull(),
  unitPrice: decimal('unit_price', { precision: 12, scale: 4 }).notNull(),
  totalPrice: decimal('total_price', { precision: 12, scale: 2 }).notNull(),
  confidenceScore: decimal('confidence_score', { precision: 5, scale: 4 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Lotes de Estoque
export const stockLots = pgTable('stock_lots', {
  id: uuid('id').primaryKey().defaultRandom(),
  ingredientId: uuid('ingredient_id').notNull().references(() => ingredients.id),
  fiscalDocumentId: uuid('fiscal_document_id').references(() => fiscalDocuments.id),
  quantity: decimal('quantity', { precision: 10, scale: 3 }).notNull(),
  unitCost: decimal('unit_cost', { precision: 12, scale: 4 }).notNull(),
  expirationDate: timestamp('expiration_date').notNull(),
  entryDate: timestamp('entry_date').notNull().defaultNow(),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Movimentações de Estoque
export const stockMovements = pgTable('stock_movements', {
  id: uuid('id').primaryKey().defaultRandom(),
  ingredientId: uuid('ingredient_id').notNull().references(() => ingredients.id),
  lotId: uuid('lot_id').references(() => stockLots.id),
  type: movementTypeEnum('type').notNull(),
  quantity: decimal('quantity', { precision: 10, scale: 3 }).notNull(),
  unitCost: decimal('unit_cost', { precision: 12, scale: 4 }),
  orderId: uuid('order_id'),
  reason: text('reason'),
  createdBy: uuid('created_by').notNull().references(() => users.id),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Categorias do Cardápio
export const menuCategories = pgTable('menu_categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description'),
  displayOrder: integer('display_order').notNull().default(0),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Produtos do Cardápio
export const menuProducts = pgTable('menu_products', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id').notNull().references(() => menuCategories.id),
  name: text('name').notNull(),
  description: text('description'),
  imageUrl: text('image_url'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  prepTimeMinutes: integer('prep_time_minutes'),
  available: boolean('available').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Ficha Técnica (Receita)
export const recipeItems = pgTable('recipe_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id').notNull().references(() => menuProducts.id),
  ingredientId: uuid('ingredient_id').notNull().references(() => ingredients.id),
  quantity: decimal('quantity', { precision: 10, scale: 3 }).notNull(),
  unit: unitEnum('unit').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Grupos de Opcionais
export const optionGroups = pgTable('option_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  minSelections: integer('min_selections').notNull().default(0),
  maxSelections: integer('max_selections'),
  required: boolean('required').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Opcionais de Produtos
export const productOptions = pgTable('product_options', {
  id: uuid('id').primaryKey().defaultRandom(),
  optionGroupId: uuid('option_group_id').notNull().references(() => optionGroups.id),
  productId: uuid('product_id').references(() => menuProducts.id),
  name: text('name').notNull(),
  additionalPrice: decimal('additional_price', { precision: 10, scale: 2 }).notNull().default('0'),
  active: boolean('active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Clientes
export const customers = pgTable('customers', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Endereços de Clientes
export const customerAddresses = pgTable('customer_addresses', {
  id: uuid('id').primaryKey().defaultRandom(),
  customerId: uuid('customer_id').notNull().references(() => customers.id),
  street: text('street').notNull(),
  number: text('number').notNull(),
  complement: text('complement'),
  neighborhood: text('neighborhood').notNull(),
  city: text('city').notNull(),
  state: text('state').notNull(),
  zipCode: text('zip_code'),
  isDefault: boolean('is_default').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Pedidos
export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderNumber: integer('order_number').notNull().unique(),
  customerId: uuid('customer_id').references(() => customers.id),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  customerAddress: text('customer_address'),
  orderType: text('order_type').notNull(), // delivery ou pickup
  status: orderStatusEnum('status').notNull().default('awaiting_whatsapp'),
  items: text('items').notNull(), // JSON com itens do pedido
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
  deliveryFee: decimal('delivery_fee', { precision: 10, scale: 2 }).default('0'),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text('payment_method'),
  paymentStatus: text('payment_status').default('pending'),
  notes: text('notes'),
  whatsappSent: boolean('whatsapp_sent').notNull().default(false),
  confirmedAt: timestamp('confirmed_at'),
  completedAt: timestamp('completed_at'),
  cancelledAt: timestamp('cancelled_at'),
  cancelReason: text('cancel_reason'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Histórico de Status dos Pedidos
export const orderStatusHistory = pgTable('order_status_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').notNull().references(() => orders.id),
  status: orderStatusEnum('status').notNull(),
  changedBy: uuid('changed_by').references(() => users.id),
  reason: text('reason'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

// Configurações
export const settings = pgTable('settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// Logs de Auditoria
export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  action: text('action').notNull(),
  entity: text('entity').notNull(),
  entityId: uuid('entity_id'),
  changes: text('changes'), // JSON com mudanças
  ipAddress: text('ip_address'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})
