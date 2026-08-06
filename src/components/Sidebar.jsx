import { LogOut } from 'lucide-react'
import { modules } from '../constants/modules'

export default function Sidebar({ profile, section, onSelect, signOut }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">FB</div>
        <div><strong>Farmacodex BIO</strong><span>ERP Multiusuario 3.2.1</span></div>
      </div>

      <nav>
        {modules.map(([id, label, Icon]) => (
          <button key={id} className={id === section ? 'active' : ''} onClick={() => onSelect(id)}>
            <Icon size={18} />{label}
          </button>
        ))}
      </nav>

      <div className="profile">
        <div><strong>{profile.nombre}</strong><span>{profile.rol}</span></div>
        <button title="Cerrar sesión" onClick={signOut}><LogOut size={17} /></button>
      </div>
    </aside>
  )
}
