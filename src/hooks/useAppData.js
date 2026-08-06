import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { DATA_TABLES } from '../constants/modules'

export function useAppData(session, profile) {
  const [data, setData] = useState({})
  const [dataLoading, setDataLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null)
  const [message, setMessage] = useState(null)

  function notify(text, type = 'success') {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3500)
  }

  useEffect(() => {
    if (session && profile) loadAll()
  }, [session, profile])

  async function loadAll() {
    setDataLoading(true)
    const result = {}
    for (const table of DATA_TABLES) {
      const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false })
      result[table] = error ? [] : data || []
      if (error) notify(`${table}: ${error.message}`, 'error')
    }
    setData(result)
    setDataLoading(false)
  }

  // Completa los campos "_nombre" (denormalizados) para que las tablas
  // no tengan que hacer un join cada vez que se muestran
  function enrichPayload(table, payload) {
    const final = { ...payload }
    if (table === 'clientes' && final.vendedor_id) {
      final.vendedor_nombre = data.vendedores?.find((x) => x.id === final.vendedor_id)?.nombre || null
    }
    if (table === 'productos' && final.proveedor_id) {
      final.proveedor_nombre = data.proveedores?.find((x) => x.id === final.proveedor_id)?.nombre || null
    }
    if (table === 'oportunidades') {
      final.cliente_nombre = data.clientes?.find((x) => x.id === final.cliente_id)?.nombre || null
      final.producto_nombre = data.productos?.find((x) => x.id === final.producto_id)?.nombre || null
      final.vendedor_nombre = data.vendedores?.find((x) => x.id === final.vendedor_id)?.nombre || null
    }
    if (table === 'pqrs') {
      final.cliente_nombre = data.clientes?.find((x) => x.id === final.cliente_id)?.nombre || null
      final.producto_nombre = data.productos?.find((x) => x.id === final.producto_id)?.nombre || null
    }
    if (table === 'precios_canal') { const p=data.productos?.find((x) => x.id === final.producto_id); final.producto_nombre=p?.nombre||null; final.producto_codigo=p?.codigo||null }
    if (table === 'precios_cliente') { const p=data.productos?.find((x) => x.id === final.producto_id); final.cliente_nombre=data.clientes?.find((x)=>x.id===final.cliente_id)?.nombre||null; final.producto_nombre=p?.nombre||null; final.producto_codigo=p?.codigo||null }
    if (table === 'cotizaciones') { final.cliente_nombre=data.clientes?.find((x)=>x.id===final.cliente_id)?.nombre||null; final.vendedor_nombre=data.vendedores?.find((x)=>x.id===final.vendedor_id)?.nombre||null }
    if (table === 'facturas') { final.cliente_nombre = data.clientes?.find((x) => x.id === final.cliente_id)?.nombre || null }
    if (table === 'competidores') {
      final.producto_propio_nombre = data.productos?.find((x) => x.id === final.producto_propio_id)?.nombre || null
    }
    return final
  }

  async function saveRecord(table, record, id) {
    const payload = enrichPayload(table, { ...record })
    Object.keys(payload).forEach((k) => {
      if (payload[k] === '') payload[k] = null
    })
    delete payload.id
    delete payload.created_at
    delete payload.updated_at

    const operation = id ? supabase.from(table).update(payload).eq('id', id) : supabase.from(table).insert(payload)
    const { error } = await operation
    if (error) return notify(error.message, 'error')
    notify('Registro guardado')
    setModal(null)
    loadAll()
  }

  async function importRecords(table, records) {
    const payload = records.map(r => enrichPayload(table, r))
    const { error } = await supabase.from(table).insert(payload)
    if (error) return notify(error.message, 'error')
    notify(`${records.length} registros importados`); loadAll()
  }

  async function removeRecord(table, id) {
    if (!confirm('¿Eliminar este registro?')) return
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) return notify(error.message, 'error')
    notify('Registro eliminado')
    loadAll()
  }


  async function saveDocument(table, record, id) {
    return saveRecord(table, record, id)
  }

  async function removeDocument(table, id) {
    return removeRecord(table, id)
  }

  return { data, dataLoading, query, setQuery, modal, setModal, message, notify, loadAll, saveRecord, importRecords, removeRecord, saveDocument, removeDocument }
}
