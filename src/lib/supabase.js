import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// true solo si las dos variables de entorno están presentes
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey)

// Si no está configurado, usamos valores de relleno para que createClient
// no truene; App.jsx muestra la pantalla "Conecta Supabase" en ese caso
// y nunca llega a usar este cliente para hacer peticiones reales.
export const supabase = createClient(
  supabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  supabaseConfigured ? supabaseKey : 'placeholder-key'
)
