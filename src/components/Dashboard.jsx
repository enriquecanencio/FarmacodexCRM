import Kpi from './Kpi'
import { money } from '../utils/format'

export default function Dashboard({ data, profile }) {
  const pipeline = (data.oportunidades || []).reduce((a, x) => a + Number(x.valor || 0), 0)

  return (
    <>
      <div className="kpis">
        <Kpi label="Clientes" value={(data.clientes || []).length} />
        <Kpi label="Productos" value={(data.productos || []).length} />
        <Kpi label="Pipeline" value={money(pipeline)} />
        <Kpi label="PQRS abiertas" value={(data.pqrs || []).filter((x) => x.estado !== 'Cerrada').length} />
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Sesión activa</h3>
          <p><strong>{profile.nombre}</strong></p>
          <p>Rol: {profile.rol}</p>
          <p>Correo: {profile.email}</p>
        </div>
        <div className="card">
          <h3>Estado</h3>
          <p>Base central: <b>Supabase PostgreSQL</b></p>
          <p>Usuarios: <b>Supabase Auth</b></p>
          <p>Frontend: <b>Vercel</b></p>
        </div>
      </div>
    </>
  )
}
