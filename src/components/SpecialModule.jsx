import { modules } from '../constants/modules'

export default function SpecialModule({ section, data }) {
  return (
    <div className="card special">
      <h2>{modules.find((x) => x[0] === section)?.[1]}</h2>
      <p>La tabla y seguridad de este módulo ya están creadas en Supabase.</p>
      <p>Registros: {(data[section] || []).length}</p>
    </div>
  )
}
