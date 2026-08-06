import { useRef } from 'react'
import { Pencil, Trash2, Download, Upload, FileSpreadsheet } from 'lucide-react'
import { pretty, formatCell } from '../utils/format'
import { exportExcel, downloadTemplate, readExcel } from '../utils/excel'

export default function CrudTable({ table, config, rows, query, canWrite, edit, remove, importRows, notify }) {
  const inputRef=useRef(); const filtered=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(query.toLowerCase()))
  const mass=['productos','clientes','proveedores'].includes(table)
  async function upload(e){ try{ const parsed=await readExcel(e.target.files[0]); if(parsed.length) await importRows(table,parsed); }catch(err){notify(err.message,'error')} finally{e.target.value=''} }
  return <div className="card">
    <div className="card-title"><div><h3>{config.title}</h3><span>{filtered.length} registros</span></div><div className="table-tools">
      {mass&&canWrite&&<><button className="secondary" onClick={()=>downloadTemplate(config,`plantilla_${table}`)}><FileSpreadsheet size={16}/>Plantilla</button><button className="secondary" onClick={()=>inputRef.current.click()}><Upload size={16}/>Carga masiva</button><input ref={inputRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={upload}/></>}
      <button className="secondary" onClick={()=>exportExcel(filtered,table)}><Download size={16}/>Excel</button>
    </div></div>
    <div className="table-wrap"><table><thead><tr>{config.columns.map(c=><th key={c}>{pretty(c)}</th>)}{canWrite&&<th>Acciones</th>}</tr></thead><tbody>{filtered.map(r=><tr key={r.id}>{config.columns.map(c=><td key={c}>{formatCell(c,r[c])}</td>)}{canWrite&&<td><div className="actions"><button onClick={()=>edit(r.id)}><Pencil size={15}/></button><button className="danger" onClick={()=>remove(r.id)}><Trash2 size={15}/></button></div></td>}</tr>)}</tbody></table></div>
  </div>
}
