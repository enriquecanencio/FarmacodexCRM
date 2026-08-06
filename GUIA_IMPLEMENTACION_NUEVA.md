# Guía de implementación limpia — Farmacodex BIO MVP 5.2

## 1. Crear Supabase nuevo

Cree un proyecto independiente. No reutilice la base anterior durante las pruebas.

## 2. Instalar la base

Abra `supabase/01_instalacion_nueva.sql`, copie todo y ejecútelo una sola vez en **SQL Editor > New query > Run**.

Verifique en Table Editor las tablas `profiles`, `clientes`, `productos`, `proveedores`, `vendedores`, `oportunidades`, `pqrs`, `competidores`, `precios_canal`, `precios_cliente`, `cotizaciones`, `facturas` y `numeraciones`.

## 3. Crear GitHub nuevo

Cree un repositorio vacío. Suba directamente los archivos de este paquete; `package.json` debe quedar en la raíz. No suba `.env`, `node_modules` ni `dist`.

## 4. Crear Vercel nuevo

Importe el repositorio. Use Vite, comando `npm run build` y salida `dist`.

Agregue:

- `VITE_SUPABASE_URL`: URL exacta `https://...supabase.co`, sin rutas adicionales.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: clave pública/publicable, nunca `service_role`.

Habilite ambas para Production, Preview y Development. Despliegue.

## 5. Configurar autenticación

En Supabase > Authentication > URL Configuration configure como Site URL la URL de Vercel y agregue `https://su-proyecto.vercel.app/**` en Redirect URLs.

## 6. Crear el administrador

Registre el primer usuario desde la aplicación. El trigger lo asigna como `admin`. Los siguientes usuarios quedan como `consulta` hasta que el administrador cambie su rol en `profiles`.

## 7. Pruebas mínimas

Cree un registro en cada módulo y confirme los prefijos: productos 11, clientes 21, proveedores 31, vendedores 41, cotizaciones 51, facturas 61, oportunidades 81 y PQRS 91.

Pruebe además contactos múltiples, selección de municipios, carga Excel, listas de precios, PDF de cotización/factura y reportes por fechas.
