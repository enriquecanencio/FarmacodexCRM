export const money = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Number(n) || 0)

export function pretty(s) {
  return s.replaceAll('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export function formatCell(key, value) {
  if (value == null) return '—'
  if (['precio', 'costo', 'valor', 'meta', 'ventas'].includes(key)) return money(value)
  return String(value)
}

// Convierte los campos numéricos del formulario de texto a número antes de guardar
export function normalize(form, fields) {
  const result = { ...form }
  fields.forEach(([key, , type]) => {
    if (type === 'number' && result[key] !== '' && result[key] != null) result[key] = Number(result[key])
  })
  return result
}
