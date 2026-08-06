import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'
import { supabaseConfigured } from './lib/supabase'
import { useAuth } from './hooks/useAuth'
import { useAppData } from './hooks/useAppData'
import Login from './components/Login'
import SetupScreen from './components/SetupScreen'
import AppShell from './components/AppShell'

export default function App() {
  const { session, profile, loading, authError, signOut } = useAuth()
  const appData = useAppData(session, profile)

  useEffect(() => {
    if (authError) appData.notify(authError, 'error')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authError])

  if (loading) {
    return (
      <div className="center">
        <div className="spinner" />
        <p>Cargando Farmacodex BIO ERP...</p>
      </div>
    )
  }
  if (!supabaseConfigured) return <SetupScreen />
  if (!session) return <Login />
  if (!profile) {
    return (
      <div className="center">
        <AlertTriangle size={42} />
        <h2>Usuario sin perfil</h2>
        <p>Ejecuta el script de creación del administrador.</p>
        <button onClick={signOut}>Cerrar sesión</button>
      </div>
    )
  }

  return <AppShell profile={profile} signOut={signOut} appData={appData} />
}
