# del_patio_al_plato_web

Landing pública de **Del Patio al Plato** · «Mira lo que comes».

- Sitio estático (Vite + React) publicado en GitHub Pages: https://delpatioalplato.com
- Lista de espera: inserción directa en Supabase (`public.waitlist_dpap`) con la clave pública. RLS permite solo INSERT a visitantes; nadie puede leer los correos desde el sitio.
- Curso: el botón de Hotmart se configura en `src/lib/course-link.ts` (`HOTMART_COURSE_URL`).

## Desarrollo

```bash
npm ci
npm run dev
npm run build
```
