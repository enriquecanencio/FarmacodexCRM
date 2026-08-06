export const NUMERIC_CODE_TABLES = {
  productos: { field: 'codigo', prefix: '11', label: 'producto' },
  clientes: { field: 'codigo', prefix: '21', label: 'cliente' },
  proveedores: { field: 'codigo', prefix: '31', label: 'proveedor' },
  vendedores: { field: 'codigo', prefix: '41', label: 'vendedor' },
  cotizaciones: { field: 'numero', prefix: '51', label: 'cotización' },
  facturas: { field: 'numero', prefix: '61', label: 'factura' },
  oportunidades: { field: 'codigo', prefix: '81', label: 'oportunidad' },
  pqrs: { field: 'numero', prefix: '91', label: 'PQRS' },
}

export function isNumericCodeTable(table) {
  return Boolean(NUMERIC_CODE_TABLES[table])
}

export function codeFieldFor(table) {
  return NUMERIC_CODE_TABLES[table]?.field || null
}
