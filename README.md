# del_patio_al_plato_web

Landing pública de **Del Patio al Plato** · Huertos Urbanos & Momentos Verdes.

- Sitio estático (Vite + React) publicado en GitHub Pages: https://delpatioalplato.com
- Lista de espera: inserción directa en Supabase (`public.waitlist_dpap`) con la clave pública. RLS permite solo INSERT a visitantes; nadie puede leer los correos desde el sitio.
- Curso: el botón inferior de `#curso` apunta a `/mi_primer_huerto` (`src/lib/course-link.ts`).
- Inscripción del curso: `/checkout_curso` (también `/checkout`). Inscripción de la guía: `/checkout_guia`.
- Rutas oficiales: `/tu_primera_cosecha`, `/mi_primer_huerto`, `/checkout_curso`, `/checkout_guia`, `/soluciones_dpap`, `/la_bestia`, `/contacto`, `/terminos_de_uso`.
- Buzón de la comunidad: inserción directa en Supabase (`public.mensajes_comunidad_dpap`) desde `/contacto`. RLS permite solo INSERT a visitantes.
- Las rutas antiguas (`/tu_primer_brote`, `/tu-primer-brote`, `/semilla`, `/mi-primer-huerto`, `/tu-comienzo`) redirigen a las canónicas.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
```
