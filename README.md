# del_patio_al_plato_web

Landing pública de **Del Patio al Plato** · Huertos Urbanos & Momentos Verdes.

- Sitio estático (Vite + React) publicado en GitHub Pages: https://delpatioalplato.com
- Lista de espera: inserción directa en Supabase (`public.waitlist_dpap`) con la clave pública. RLS permite solo INSERT a visitantes; nadie puede leer los correos desde el sitio.
- Curso: el botón inferior de `#curso` apunta a `/mi_primer_huerto` (`src/lib/course-link.ts`).
- Rutas oficiales: `/tu_primer_brote`, `/mi_primer_huerto`, `/tu_comienzo`, `/semilla`.
- Las rutas antiguas con guion (`/tu-primer-brote`, `/mi-primer-huerto`, `/tu-comienzo`) redirigen a las canónicas con guion bajo.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
```
