import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import * as XLSX from 'xlsx'
export default function Reports({data}){
 const [from,setFrom]=useState('');const [to,setTo]=useState('')
 const opps=useMemo(()=> (data.oportunidades||[]).filter(o=>{const d=o.fecha_creacion||o.created_at?.slice(0,10);return(!from||d>=from)&&(!to||d<=to)}),[data,from,to])
 const group=(key)=>Object.entries(opps.reduce((a,o)=>{const k=o[key]||'Sin definir';a[k]=(a[k]||0)+1;return a},{})).map(([nombre,oportunidades])=>({nombre,oportunidades}))
 const cliente=group('cliente_nombre'),vendedor=group('vendedor_nombre'),producto=group('producto_nombre')
 const comp=(data.competidores||[]).map(c=>({fecha:c.fecha_registro,producto_farmacodex:c.producto_propio_nombre,competidor:c.nombre,marca:c.marca,empresa:c.empresa,precio:c.precio,canal:c.canal}))
 const exportAll=()=>{const wb=XLSX.utils.book_new();[['Oportunidades por cliente',cliente],['Oportunidades por vendedor',vendedor],['Oportunidades por producto',producto],['Competidores',comp]].forEach(([n,r])=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(r),n.slice(0,31)));XLSX.writeFile(wb,`reporte_farmacodex_${from||'inicio'}_${to||'hoy'}.xlsx`)}
 return <div className="reports"><div className="card report-filter"><div><h3>Reportes comerciales</h3><span>Selecciona el rango de fechas para las oportunidades.</span></div><label>Desde<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>Hasta<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label><button className="primary" onClick={exportAll}><Download size={16}/>Exportar reporte</button></div><ReportTable title="Oportunidades por cliente" rows={cliente}/><ReportTable title="Oportunidades por vendedor" rows={vendedor}/><ReportTable title="Oportunidades por producto" rows={producto}/><div className="card"><h3>Estado de competidores</h3><div className="table-wrap"><table><thead><tr><th>Fecha</th><th>Producto Farmacodex</th><th>Competidor</th><th>Marca</th><th>Empresa</th><th>Precio</th><th>Canal</th></tr></thead><tbody>{comp.map((r,i)=><tr key={i}>{Object.values(r).map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div></div></div>
}
function ReportTable({title,rows}){return <div className="card"><h3>{title}</h3><div className="table-wrap"><table><thead><tr><th>Nombre</th><th>Número de oportunidades</th></tr></thead><tbody>{rows.map(r=><tr key={r.nombre}><td>{r.nombre}</td><td>{r.oportunidades}</td></tr>)}</tbody></table></div></div>}
