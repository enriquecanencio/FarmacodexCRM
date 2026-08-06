# Farmacodex BIO MVP 5.2

Proyecto nuevo y ligero de CRM/ERP comercial para Farmacodex BIO.

## Instalación limpia

1. Cree un proyecto nuevo en Supabase.
2. Ejecute una sola vez `supabase/01_instalacion_nueva.sql`.
3. Cree un repositorio nuevo en GitHub y suba el contenido de esta carpeta.
4. Importe el repositorio en Vercel.
5. Configure `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
6. Despliegue y cree el primer usuario, que recibirá el rol `admin`.

No ejecute migraciones de versiones anteriores sobre esta base nueva.

## Funciones incluidas

- Códigos numéricos automáticos por módulo.
- Clientes y proveedores con contactos múltiples.
- Colombia, departamentos y municipios.
- Productos, vendedores, oportunidades y PQRS.
- Probabilidad automática por etapa de oportunidad.
- Lista general y precios por cliente con código del producto.
- Cotizaciones y facturas con varios productos y PDF.
- Reportes por rango de fechas, cliente, vendedor, producto y competidores.
- Importación y exportación Excel.
