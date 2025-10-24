# Bitácora Papemarket — Sprint 1

## [1.0.0] - 2025-10-23

### Mejoras
- Agregado endpoint `/api/debug` para diagnóstico Supabase SSR.
- Refactor de `createClientServer()` con manejo robusto de cookies.
- Corrección de rutas `/login` y `/register`.
- Persistencia de sesión estable tras login en App Router.
- Diseño visual actualizado (navbar + sidebar + gradientes).

### Errores corregidos
- Error `Invalid supabaseUrl` por variables `.env.local` faltantes.
- Error `Cannot read properties of undefined (reading 'getUser')` en `/stores`.
- Redirección incorrecta post-login.
