import { useEffect, useState } from 'react'
import { Plus, Search, RefreshCw, Moon, Sun } from 'lucide-react'
import { modules, WRITE_ROLES } from '../constants/modules'
import { configs } from '../constants/configs'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import CrudTable from './CrudTable'
import RecordModal from './RecordModal'
import CommercialDocuments from './CommercialDocuments'
import Reports from './Reports'
export default function AppShell({profile,signOut,appData}){
 const [section,setSection]=useState('dashboard');const [dark,setDark]=useState(false)
 const {data,query,setQuery,modal,setModal,message,loadAll,saveRecord,importRecords,removeRecord,saveDocument,removeDocument}=appData
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light'},[dark])
 const current=modules.find(m=>m[0]===section);const canWrite=WRITE_ROLES.includes(profile.rol);const special=['cotizaciones','facturas','reportes'].includes(section)
 function selectSection(id){setSection(id);setQuery('')}
 return <div className="app"><Sidebar profile={profile} section={section} onSelect={selectSection} signOut={signOut}/><main><header><div><small>FARMACODEX BIO</small><h1>{current?.[1]}</h1></div><div className="header-actions"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar..."/></div><button className="secondary" onClick={loadAll}><RefreshCw size={16}/>Actualizar</button><button className="secondary" onClick={()=>setDark(!dark)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>{canWrite&&configs[section]&&!special&&<button className="primary" onClick={()=>setModal({table:section,id:null})}><Plus size={16}/>Nuevo</button>}</div></header><section className="content">{section==='dashboard'?<Dashboard data={data} profile={profile}/>:section==='cotizaciones'||section==='facturas'?<CommercialDocuments type={section} rows={data[section]||[]} data={data} canWrite={canWrite} saveDocument={saveDocument} removeDocument={removeDocument}/>:section==='reportes'?<Reports data={data}/>:configs[section]?<CrudTable table={section} config={configs[section]} rows={data[section]||[]} query={query} canWrite={canWrite} edit={id=>setModal({table:section,id})} remove={id=>removeRecord(section,id)} importRows={importRecords} notify={appData.notify}/>:null}</section></main>{modal&&<RecordModal table={modal.table} id={modal.id} config={configs[modal.table]} rows={data[modal.table]||[]} refs={data} close={()=>setModal(null)} save={saveRecord}/>} {message&&<div className={`toast ${message.type}`}>{message.text}</div>}</div>
}
