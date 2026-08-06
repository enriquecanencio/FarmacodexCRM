import { ShieldCheck } from 'lucide-react'

export default function SetupScreen() {
  return (
    <div className="setup">
      <ShieldCheck size={52} />
      <h1>Conecta Supabase</h1>
      <p>Configura estas variables:</p>
      <code>VITE_SUPABASE_URL</code>
      <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>
    </div>
  )
}
