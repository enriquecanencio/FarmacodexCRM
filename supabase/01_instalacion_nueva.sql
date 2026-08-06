-- ============================================================
-- FARMACODEX BIO MVP 5.2 — Instalación limpia completa
-- Copia todo este archivo en Supabase > SQL Editor > Run
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- 1. PERFILES ----------
-- El primer usuario que se registra queda como 'admin'.
-- Los siguientes quedan como 'consulta' (solo lectura) y un
-- administrador puede subirles el rol después desde Table Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text,
  email text not null,
  rol text not null default 'consulta'
    check (rol in ('admin','gerencia','comercial','servicio_cliente','calidad','facturacion','consulta')),
  created_at timestamptz not null default now()
);

-- ---------- 2. VENDEDORES ----------
create table if not exists public.vendedores (
  id uuid primary key default gen_random_uuid(),
  codigo text,
  nombre text not null,
  zona text,
  email text,
  telefono text,
  celular text,
  estado text default 'Activo' check (estado in ('Activo','Inactivo')),
  created_at timestamptz not null default now()
);

-- ---------- 3. PROVEEDORES ----------
create table if not exists public.proveedores (
  id uuid primary key default gen_random_uuid(),
  codigo text,
  nombre text not null,
  direccion text,
  telefono text,
  celular text,
  email text,
  pais text default 'Colombia',
  departamento text,
  municipio text,
  contactos jsonb default '[]'::jsonb,
  leadtime text,
  estado text default 'Activo' check (estado in ('Activo','En evaluación','Inactivo')),
  created_at timestamptz not null default now()
);

-- ---------- 4. CLIENTES ----------
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  codigo text,
  nombre text not null,
  nit text,
  direccion text,
  ciudad text,
  pais text default 'Colombia',
  departamento text,
  municipio text,
  contactos jsonb default '[]'::jsonb,
  telefono text,
  celular text,
  email text,
  vendedor_id uuid references public.vendedores(id) on delete set null,
  vendedor_nombre text,
  estado text default 'Prospecto' check (estado in ('Activo','Prospecto','Inactivo')),
  created_at timestamptz not null default now()
);

-- ---------- 5. PRODUCTOS ----------
create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  codigo text,
  nombre text not null,
  categoria text check (categoria in ('Cosmético','Homeopático','Medicamento','Fitoterapéutico','Alimento','Suplemento dietario','Dispositivo médico','Otro')),
  forma text check (forma in ('Crema','Gel','Roll-On','Líquido','Cápsulas','Tabletas','Polvo','Gotas','Otro')),
  presentacion numeric(14,2),
  unidad text check (unidad in ('g','kg','ml','L','cápsulas','tabletas','sobres')),
  costo numeric(14,2),
  precio numeric(14,2),
  proveedor_id uuid references public.proveedores(id) on delete set null,
  proveedor_nombre text,
  estado text default 'Activo' check (estado in ('Activo','En desarrollo','Inactivo')),
  created_at timestamptz not null default now()
);

-- ---------- 6. OPORTUNIDADES ----------
create table if not exists public.oportunidades (
  id uuid primary key default gen_random_uuid(),
  codigo text,
  cliente_id uuid references public.clientes(id) on delete set null,
  cliente_nombre text,
  producto_id uuid references public.productos(id) on delete set null,
  producto_nombre text,
  valor numeric(14,2) default 0,
  probabilidad numeric(5,2) default 0,
  etapa text default 'Prospección' check (etapa in ('Prospección','Calificación','Propuesta','Negociación','Ganada','Perdida')),
  vendedor_id uuid references public.vendedores(id) on delete set null,
  vendedor_nombre text,
  fecha_creacion date not null default current_date,
  posible_fecha_cierre date,
  created_at timestamptz not null default now()
);

-- ---------- 7. PQRS ----------
create table if not exists public.pqrs (
  id uuid primary key default gen_random_uuid(),
  numero text,
  tipo text check (tipo in ('Petición','Queja por calidad','Queja por servicio','Reclamo','Sugerencia','Felicitación')),
  cliente_id uuid references public.clientes(id) on delete set null,
  cliente_nombre text,
  producto_id uuid references public.productos(id) on delete set null,
  producto_nombre text,
  prioridad text check (prioridad in ('Baja','Media','Alta','Crítica')),
  estado text default 'Abierta' check (estado in ('Abierta','En proceso','Cerrada')),
  fecha date default current_date,
  comentarios text,
  created_at timestamptz not null default now()
);

-- ---------- 8. COMPETIDORES (inteligencia competitiva) ----------
create table if not exists public.competidores (
  id uuid primary key default gen_random_uuid(),
  fecha_registro date default current_date,
  producto_propio_id uuid references public.productos(id) on delete set null,
  producto_propio_nombre text,
  nombre text,
  marca text,
  empresa text,
  categoria text,
  presentacion numeric(14,2),
  unidad text check (unidad in ('g','kg','ml','L','cápsulas','tabletas','sobres')),
  precio numeric(14,2),
  canal text,
  ingredientes text,
  tecnologia text,
  created_at timestamptz not null default now()
);

-- ---------- 9. PRECIOS POR CANAL ----------
create table if not exists public.precios_canal (
  id uuid primary key default gen_random_uuid(),
  producto_id uuid references public.productos(id) on delete cascade,
  producto_nombre text,
  producto_codigo text,
  canal text,
  precio numeric(14,2),
  vigencia_desde date,
  vigencia_hasta date,
  estado text default 'Activo' check (estado in ('Activo','Inactivo')),
  created_at timestamptz not null default now()
);

-- ---------- 10. PRECIOS POR CLIENTE ----------
create table if not exists public.precios_cliente (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id) on delete cascade,
  cliente_nombre text,
  producto_id uuid references public.productos(id) on delete cascade,
  producto_nombre text,
  producto_codigo text,
  precio numeric(14,2),
  descuento numeric(5,2),
  vigencia_desde date,
  vigencia_hasta date,
  terminos text,
  created_at timestamptz not null default now()
);

-- ---------- 11. COTIZACIONES ----------
create table if not exists public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  numero text,
  cliente_id uuid references public.clientes(id) on delete set null,
  cliente_nombre text,
  vendedor_id uuid references public.vendedores(id) on delete set null,
  vendedor_nombre text,
  valor_total numeric(14,2) default 0,
  estado text default 'Borrador' check (estado in ('Borrador','Enviada','Aprobada','Rechazada')),
  fecha date default current_date,
  valida_hasta date,
  notas text,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- ---------- 12. FACTURAS ----------
create table if not exists public.facturas (
  id uuid primary key default gen_random_uuid(),
  numero text,
  cliente_id uuid references public.clientes(id) on delete set null,
  cliente_nombre text,
  cotizacion_id uuid references public.cotizaciones(id) on delete set null,
  valor_total numeric(14,2) default 0,
  estado text default 'Pendiente' check (estado in ('Pendiente','Pagada','Vencida','Anulada')),
  fecha_emision date default current_date,
  fecha_vencimiento date,
  items jsonb not null default '[]'::jsonb,
  notas text,
  created_at timestamptz not null default now()
);

-- ---------- 13. Funciones auxiliares de permisos ----------
-- Roles que pueden crear/editar/borrar información (todo lo demás es solo lectura)
create or replace function public.can_write()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and rol in ('admin','gerencia','comercial','servicio_cliente','calidad','facturacion')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and rol = 'admin'
  );
$$;

-- ---------- 14. Trigger: crear perfil automático al registrarse ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  total_usuarios int;
begin
  select count(*) into total_usuarios from public.profiles;
  insert into public.profiles (id, nombre, email, rol)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'nombre', new.email),
    new.email,
    case when total_usuarios = 0 then 'admin' else 'consulta' end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- 15. Activar Row Level Security en todas las tablas ----------
alter table public.profiles enable row level security;
alter table public.vendedores enable row level security;
alter table public.proveedores enable row level security;
alter table public.clientes enable row level security;
alter table public.productos enable row level security;
alter table public.oportunidades enable row level security;
alter table public.pqrs enable row level security;
alter table public.competidores enable row level security;
alter table public.precios_canal enable row level security;
alter table public.precios_cliente enable row level security;
alter table public.cotizaciones enable row level security;
alter table public.facturas enable row level security;

-- ---------- 16. Políticas: profiles ----------
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles for select using (auth.role() = 'authenticated');
drop policy if exists "profiles_update" on public.profiles;
create policy "profiles_update" on public.profiles for update using (auth.uid() = id or public.is_admin());

-- ---------- 17. Políticas genéricas para las tablas de datos ----------
-- Todos los usuarios autenticados pueden leer; solo los roles con
-- permiso de escritura (ver can_write) pueden crear/editar/borrar.
do $$
declare
  t text;
begin
  foreach t in array array[
    'vendedores','proveedores','clientes','productos','oportunidades',
    'pqrs','competidores','precios_canal','precios_cliente','cotizaciones','facturas'
  ]
  loop
    execute format('drop policy if exists "%s_select" on public.%I', t, t);
    execute format('create policy "%s_select" on public.%I for select using (auth.role() = ''authenticated'')', t, t);

    execute format('drop policy if exists "%s_insert" on public.%I', t, t);
    execute format('create policy "%s_insert" on public.%I for insert with check (public.can_write())', t, t);

    execute format('drop policy if exists "%s_update" on public.%I', t, t);
    execute format('create policy "%s_update" on public.%I for update using (public.can_write())', t, t);

    execute format('drop policy if exists "%s_delete" on public.%I', t, t);
    execute format('create policy "%s_delete" on public.%I for delete using (public.can_write())', t, t);
  end loop;
end $$;


-- ---------- 18. MOTOR DE CÓDIGOS NUMÉRICOS ----------
-- ============================================================
-- FARMACODEX BIO ERP 4.1 — CÓDIGOS NUMÉRICOS AUTOMÁTICOS
-- Ejecutar UNA SOLA VEZ en Supabase > SQL Editor > New query
-- Esta migración normaliza los códigos existentes y crea un motor
-- transaccional para evitar duplicados entre usuarios y cargas Excel.
-- ============================================================



-- 1. Campo de código para oportunidades
alter table public.oportunidades add column if not exists codigo text;

-- 2. Tabla central de numeraciones
create table if not exists public.numeraciones (
  modulo text primary key,
  prefijo text not null check (prefijo ~ '^[0-9]{2}$'),
  ultimo_consecutivo bigint not null default 0 check (ultimo_consecutivo >= 0),
  actualizado_en timestamptz not null default now()
);

insert into public.numeraciones (modulo, prefijo, ultimo_consecutivo) values
  ('productos',     '11', 0),
  ('clientes',      '21', 0),
  ('proveedores',   '31', 0),
  ('vendedores',    '41', 0),
  ('cotizaciones',  '51', 0),
  ('facturas',      '61', 0),
  ('oportunidades', '81', 0),
  ('pqrs',          '91', 0)
on conflict (modulo) do update set prefijo = excluded.prefijo;

-- 3. Normalizar todos los registros actuales a códigos de 8 dígitos.
-- Las relaciones no se rompen porque utilizan UUID, no estos códigos visibles.
with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.productos
)
update public.productos t set codigo = '11' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.clientes
)
update public.clientes t set codigo = '21' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.proveedores
)
update public.proveedores t set codigo = '31' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.vendedores
)
update public.vendedores t set codigo = '41' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.cotizaciones
)
update public.cotizaciones t set numero = '51' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.facturas
)
update public.facturas t set numero = '61' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.oportunidades
)
update public.oportunidades t set codigo = '81' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

with numbered as (
  select id, row_number() over (order by created_at nulls last, id)::bigint as seq
  from public.pqrs
)
update public.pqrs t set numero = '91' || lpad(numbered.seq::text, 6, '0')
from numbered where t.id = numbered.id;

-- 4. Sincronizar cada contador con la cantidad actual de registros
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.productos), actualizado_en = now() where modulo = 'productos';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.clientes), actualizado_en = now() where modulo = 'clientes';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.proveedores), actualizado_en = now() where modulo = 'proveedores';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.vendedores), actualizado_en = now() where modulo = 'vendedores';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.cotizaciones), actualizado_en = now() where modulo = 'cotizaciones';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.facturas), actualizado_en = now() where modulo = 'facturas';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.oportunidades), actualizado_en = now() where modulo = 'oportunidades';
update public.numeraciones set ultimo_consecutivo = (select count(*) from public.pqrs), actualizado_en = now() where modulo = 'pqrs';

-- 5. Función transaccional: bloquea una sola fila de numeración,
-- incrementa el consecutivo y devuelve exactamente 8 dígitos.
create or replace function public.siguiente_codigo_numerico(p_modulo text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prefijo text;
  v_siguiente bigint;
begin
  update public.numeraciones
     set ultimo_consecutivo = ultimo_consecutivo + 1,
         actualizado_en = now()
   where modulo = p_modulo
   returning prefijo, ultimo_consecutivo into v_prefijo, v_siguiente;

  if not found then
    raise exception 'No existe configuración de numeración para el módulo %', p_modulo;
  end if;

  if v_siguiente > 999999 then
    raise exception 'Se agotó el rango de seis dígitos para el módulo %', p_modulo;
  end if;

  return v_prefijo || lpad(v_siguiente::text, 6, '0');
end;
$$;

-- 6. Triggers específicos. Siempre generan el código en INSERT,
-- incluso durante cargas masivas, para garantizar integridad.
create or replace function public.asignar_codigo_productos() returns trigger language plpgsql security definer set search_path=public as $$ begin new.codigo := public.siguiente_codigo_numerico('productos'); return new; end $$;
create or replace function public.asignar_codigo_clientes() returns trigger language plpgsql security definer set search_path=public as $$ begin new.codigo := public.siguiente_codigo_numerico('clientes'); return new; end $$;
create or replace function public.asignar_codigo_proveedores() returns trigger language plpgsql security definer set search_path=public as $$ begin new.codigo := public.siguiente_codigo_numerico('proveedores'); return new; end $$;
create or replace function public.asignar_codigo_vendedores() returns trigger language plpgsql security definer set search_path=public as $$ begin new.codigo := public.siguiente_codigo_numerico('vendedores'); return new; end $$;
create or replace function public.asignar_numero_cotizaciones() returns trigger language plpgsql security definer set search_path=public as $$ begin new.numero := public.siguiente_codigo_numerico('cotizaciones'); return new; end $$;
create or replace function public.asignar_numero_facturas() returns trigger language plpgsql security definer set search_path=public as $$ begin new.numero := public.siguiente_codigo_numerico('facturas'); return new; end $$;
create or replace function public.asignar_codigo_oportunidades() returns trigger language plpgsql security definer set search_path=public as $$ begin new.codigo := public.siguiente_codigo_numerico('oportunidades'); return new; end $$;
create or replace function public.asignar_numero_pqrs() returns trigger language plpgsql security definer set search_path=public as $$ begin new.numero := public.siguiente_codigo_numerico('pqrs'); return new; end $$;

drop trigger if exists trg_codigo_productos on public.productos;
create trigger trg_codigo_productos before insert on public.productos for each row execute function public.asignar_codigo_productos();
drop trigger if exists trg_codigo_clientes on public.clientes;
create trigger trg_codigo_clientes before insert on public.clientes for each row execute function public.asignar_codigo_clientes();
drop trigger if exists trg_codigo_proveedores on public.proveedores;
create trigger trg_codigo_proveedores before insert on public.proveedores for each row execute function public.asignar_codigo_proveedores();
drop trigger if exists trg_codigo_vendedores on public.vendedores;
create trigger trg_codigo_vendedores before insert on public.vendedores for each row execute function public.asignar_codigo_vendedores();
drop trigger if exists trg_numero_cotizaciones on public.cotizaciones;
create trigger trg_numero_cotizaciones before insert on public.cotizaciones for each row execute function public.asignar_numero_cotizaciones();
drop trigger if exists trg_numero_facturas on public.facturas;
create trigger trg_numero_facturas before insert on public.facturas for each row execute function public.asignar_numero_facturas();
drop trigger if exists trg_codigo_oportunidades on public.oportunidades;
create trigger trg_codigo_oportunidades before insert on public.oportunidades for each row execute function public.asignar_codigo_oportunidades();
drop trigger if exists trg_numero_pqrs on public.pqrs;
create trigger trg_numero_pqrs before insert on public.pqrs for each row execute function public.asignar_numero_pqrs();

-- 7. Restricciones e índices únicos
alter table public.productos drop constraint if exists productos_codigo_numerico_check;
alter table public.productos add constraint productos_codigo_numerico_check check (codigo ~ '^11[0-9]{6}$');
alter table public.clientes drop constraint if exists clientes_codigo_numerico_check;
alter table public.clientes add constraint clientes_codigo_numerico_check check (codigo ~ '^21[0-9]{6}$');
alter table public.proveedores drop constraint if exists proveedores_codigo_numerico_check;
alter table public.proveedores add constraint proveedores_codigo_numerico_check check (codigo ~ '^31[0-9]{6}$');
alter table public.vendedores drop constraint if exists vendedores_codigo_numerico_check;
alter table public.vendedores add constraint vendedores_codigo_numerico_check check (codigo ~ '^41[0-9]{6}$');
alter table public.cotizaciones drop constraint if exists cotizaciones_numero_numerico_check;
alter table public.cotizaciones add constraint cotizaciones_numero_numerico_check check (numero ~ '^51[0-9]{6}$');
alter table public.facturas drop constraint if exists facturas_numero_numerico_check;
alter table public.facturas add constraint facturas_numero_numerico_check check (numero ~ '^61[0-9]{6}$');
alter table public.oportunidades drop constraint if exists oportunidades_codigo_numerico_check;
alter table public.oportunidades add constraint oportunidades_codigo_numerico_check check (codigo ~ '^81[0-9]{6}$');
alter table public.pqrs drop constraint if exists pqrs_numero_numerico_check;
alter table public.pqrs add constraint pqrs_numero_numerico_check check (numero ~ '^91[0-9]{6}$');

create unique index if not exists productos_codigo_unique on public.productos(codigo);
create unique index if not exists clientes_codigo_unique on public.clientes(codigo);
create unique index if not exists proveedores_codigo_unique on public.proveedores(codigo);
create unique index if not exists vendedores_codigo_unique on public.vendedores(codigo);
create unique index if not exists cotizaciones_numero_unique on public.cotizaciones(numero);
create unique index if not exists facturas_numero_unique on public.facturas(numero);
create unique index if not exists oportunidades_codigo_unique on public.oportunidades(codigo);
create unique index if not exists pqrs_numero_unique on public.pqrs(numero);

-- La tabla de numeraciones no se expone directamente al navegador.
alter table public.numeraciones enable row level security;
revoke all on table public.numeraciones from anon, authenticated;
revoke all on function public.siguiente_codigo_numerico(text) from anon, authenticated;


-- ============================================================
-- Listo. Crea tu primer usuario desde la app: quedará como admin.
-- ============================================================

-- ---------- 19. PROBABILIDAD AUTOMÁTICA POR ETAPA ----------
create or replace function public.aplicar_probabilidad_oportunidad()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.probabilidad := case new.etapa
    when 'Prospección' then 10
    when 'Calificación' then 30
    when 'Propuesta' then 50
    when 'Negociación' then 80
    when 'Ganada' then 100
    when 'Perdida' then 0
    else coalesce(new.probabilidad, 0)
  end;
  if new.fecha_creacion is null then new.fecha_creacion := current_date; end if;
  return new;
end;
$$;

drop trigger if exists trg_probabilidad_oportunidad on public.oportunidades;
create trigger trg_probabilidad_oportunidad
  before insert or update of etapa on public.oportunidades
  for each row execute function public.aplicar_probabilidad_oportunidad();

-- ============================================================
-- INSTALACIÓN COMPLETA. No ejecute scripts adicionales.
-- Cree el primer usuario desde la aplicación: quedará como admin.
-- ============================================================
