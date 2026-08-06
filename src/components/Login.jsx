import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    setInfo('')

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { nombre } } })
      if (error) setError(error.message)
      else if (data.session) setInfo('Usuario creado. Ya puedes ingresar.')
      else setInfo('Usuario creado. Revisa tu correo para confirmar la cuenta.')
    }
    setBusy(false)
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="login-logo">FB</div>
        <h1>Farmacodex BIO</h1>
        <p>ERP Commercial Intelligence 5.2</p>
        <div className="login-tabs">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); setInfo('') }}>Ingresar</button>
          <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError(''); setInfo('') }}>Crear usuario</button>
        </div>
        {mode === 'register' && (
          <label>Nombre<input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} /></label>
        )}
        <label>Correo<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Contraseña<input type="password" minLength="8" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <div className="error">{error}</div>}
        {info && <div className="info">{info}</div>}
        <button className="primary" disabled={busy}>{busy ? 'Procesando...' : mode === 'login' ? 'Iniciar sesión' : 'Crear usuario'}</button>
        <small className="login-note">El primer usuario registrado recibe automáticamente el rol de administrador. Los siguientes usuarios reciben rol de consulta.</small>
      </form>
    </div>
  )
}
