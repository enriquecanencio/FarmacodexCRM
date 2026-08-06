import { useEffect, useState } from 'react'
import { X, Save, Plus, Trash2 } from 'lucide-react'
import { normalize } from '../utils/format'
import { REF_TABLES, REF_LABELS, STAGE_PROBABILITIES } from '../constants/configs'
const GEO_URL='https://raw.githubusercontent.com/marcovega/colombia-json/master/colombia.min.json'
const FALLBACK=[{departamento:'Bogotá D.C.',ciudades:['Bogotá D.C.']},{departamento:'Antioquia',ciudades:['Medellín','Bello','Envigado','Itagüí','Rionegro']},{departamento:'Valle del Cauca',ciudades:['Cali','Palmira','Buenaventura','Yumbo']},{departamento:'Cundinamarca',ciudades:['Soacha','Chía','Mosquera','Funza','Zipaquirá']},{departamento:'Atlántico',ciudades:['Barranquilla','Soledad','Malambo']}]
export default function RecordModal({table,id,config,rows,refs,close,save}){
 const existing=id?rows.find(x=>x.id===id):{}
 const [form,setForm]=useState(existing||{}); const [geo,setGeo]=useState(FALLBACK)
 useEffect(()=>{fetch(GEO_URL).then(r=>r.json()).then(setGeo).catch(()=>{})},[])
 useEffect(()=>{if(!id&&['clientes','proveedores'].includes(table))setForm(f=>({...f,pais:f.pais||'Colombia'}));if(!id&&table==='oportunidades')setForm(f=>({...f,etapa:f.etapa||'Prospección',probabilidad:f.probabilidad??10,fecha_creacion:f.fecha_creacion||new Date().toISOString().slice(0,10)}))},[id,table])
 const change=(key,value)=>{const next={...form,[key]:value};if(key==='etapa')next.probabilidad=STAGE_PROBABILITIES[value]??0;if(key==='producto_id'){const p=(refs.productos||[]).find(x=>x.id===value);next.producto_codigo=p?.codigo||''}setForm(next)}
 return <div className="overlay"><div className="modal"><div className="modal-head"><div><small>GESTIÓN DE DATOS</small><h2>{id?'Editar':'Nuevo'} {config.title}</h2></div><button onClick={close}><X/></button></div><form className="form-grid" onSubmit={e=>{e.preventDefault();save(table,normalize(form,config.fields),id)}}>{config.fields.map(([key,label,type,options])=><label key={key} className={['textarea','contacts'].includes(type)?'full':''}><span>{label}</span><Field type={type} value={form[key]??''} options={options} refs={refs} geo={geo} form={form} onChange={v=>change(key,v)}/></label>)}<div className="form-actions"><button type="button" className="secondary" onClick={close}>Cancelar</button><button className="primary"><Save size={16}/>Guardar</button></div></form></div></div>
}
function Field({type,value,options,refs,onChange,geo,form}){const handle=e=>onChange(e.target.value)
 if(type==='smartcode')return <input value={value} readOnly className="readonly" placeholder="Se asigna automáticamente al guardar"/>
 if(type==='readonly')return <input value={value} readOnly className="readonly"/>
 if(type==='country')return <input value={value||'Colombia'} onChange={handle}/>
 if(type==='department')return <select value={value} onChange={handle}><option value="">Seleccionar departamento...</option>{geo.map(x=><option key={x.departamento}>{x.departamento}</option>)}</select>
 if(type==='municipality'){const cities=geo.find(x=>x.departamento===form.departamento)?.ciudades||[];return <select value={value} onChange={handle}><option value="">Seleccionar municipio...</option>{cities.map(x=><option key={x}>{x}</option>)}</select>}
 if(type==='contacts')return <Contacts value={Array.isArray(value)?value:[]} onChange={onChange}/>
 if(type==='stage')return <select value={value} onChange={handle}><option value="">Seleccionar...</option>{Object.keys(STAGE_PROBABILITIES).map(o=><option key={o}>{o}</option>)}</select>
 if(type==='select')return <select value={value} onChange={handle}><option value="">Seleccionar...</option>{options.map(o=><option key={o}>{o}</option>)}</select>
 if(type==='productsearch')return <ProductSearch value={value} products={refs.productos||[]} onChange={onChange}/>
 if(REF_TABLES[type])return <select value={value} onChange={handle}><option value="">Seleccionar {REF_LABELS[type]}...</option>{(refs[REF_TABLES[type]]||[]).map(x=><option key={x.id} value={x.id}>{x.codigo?`${x.codigo} — `:''}{x.nombre}</option>)}</select>
 if(type==='textarea')return <textarea rows="4" value={value} onChange={handle}/>
 return <input type={type} value={value} onChange={handle}/>
}
function ProductSearch({value,products,onChange}){const [q,setQ]=useState('');const selected=products.find(p=>p.id===value);const list=products.filter(p=>`${p.codigo} ${p.nombre}`.toLowerCase().includes(q.toLowerCase())).slice(0,20);return <div className="product-search"><input value={selected?`${selected.codigo} — ${selected.nombre}`:q} onChange={e=>{setQ(e.target.value);if(selected)onChange('')}} placeholder="Escribe código o nombre"/>{!selected&&q&&<div className="product-results">{list.map(p=><button type="button" key={p.id} onClick={()=>{onChange(p.id);setQ('')}}><strong>{p.codigo}</strong> — {p.nombre}</button>)}</div>}</div>}
function Contacts({value,onChange}){const add=()=>onChange([...value,{nombre:'',cargo:'',telefono:'',email:''}]);const update=(i,k,v)=>onChange(value.map((x,n)=>n===i?{...x,[k]:v}:x));return <div className="contacts-editor">{value.map((c,i)=><div className="contact-row" key={i}>{['nombre','cargo','telefono','email'].map(k=><input key={k} placeholder={k[0].toUpperCase()+k.slice(1)} value={c[k]||''} onChange={e=>update(i,k,e.target.value)}/>)}<button type="button" className="danger-icon" onClick={()=>onChange(value.filter((_,n)=>n!==i))}><Trash2 size={16}/></button></div>)}<button type="button" className="secondary" onClick={add}><Plus size={16}/>Agregar contacto</button></div>}
