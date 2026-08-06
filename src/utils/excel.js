import * as XLSX from 'xlsx'
export function exportExcel(rows, filename) {
  const cleaned = rows.map(({id,created_at,updated_at,...r}) => ({...r, contactos:Array.isArray(r.contactos)?JSON.stringify(r.contactos):r.contactos}))
  const ws = XLSX.utils.json_to_sheet(cleaned)
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Datos')
  XLSX.writeFile(wb, `${filename}.xlsx`)
}
export function downloadTemplate(config, filename) {
  const row = Object.fromEntries(config.fields.filter(f=>f[0] !== 'contactos').map(([k])=>[k,'']))
  const ws = XLSX.utils.json_to_sheet([row]); const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Plantilla'); XLSX.writeFile(wb,`${filename}.xlsx`)
}
export async function readExcel(file) {
  const data = await file.arrayBuffer(); const wb=XLSX.read(data); return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {defval:''})
}
