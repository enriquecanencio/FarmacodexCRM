import {
  LayoutDashboard, Users, Package, Truck, UserRound, Target, MessagesSquare,
  Scale, Tags, BadgeDollarSign, FileSignature, ReceiptText, FileBarChart,
} from 'lucide-react'

// [id, etiqueta visible, ícono]
export const modules = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['clientes', 'Clientes', Users],
  ['productos', 'Productos', Package],
  ['proveedores', 'Proveedores', Truck],
  ['vendedores', 'Vendedores', UserRound],
  ['oportunidades', 'Oportunidades', Target],
  ['pqrs', 'PQRS', MessagesSquare],
  ['competidores', 'Inteligencia competitiva', Scale],
  ['precios_canal', 'Precios por canal', Tags],
  ['precios_cliente', 'Precios por cliente', BadgeDollarSign],
  ['cotizaciones', 'Cotizaciones', FileSignature],
  ['facturas', 'Facturas', ReceiptText],
  ['reportes', 'Reportes', FileBarChart],
]

// Roles que pueden crear, editar y borrar información.
// Debe coincidir con la función can_write() en supabase/install_all.sql
export const WRITE_ROLES = ['admin', 'gerencia', 'comercial', 'servicio_cliente', 'calidad', 'facturacion']

// Tablas que se cargan al iniciar sesión (todas menos 'reportes', que no tiene tabla propia)
export const DATA_TABLES = [
  'clientes', 'productos', 'proveedores', 'vendedores', 'oportunidades',
  'pqrs', 'competidores', 'precios_canal', 'precios_cliente', 'cotizaciones', 'facturas',
]
