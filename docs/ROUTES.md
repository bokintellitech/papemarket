# 📍 Papemarket — Rutas (Sprint 1)

Guía oficial de rutas y estructura de navegación del proyecto.  
Formato estandarizado para documentar rutas públicas, protegidas y en desarrollo.

---

## 🏠 Rutas principales

| Ruta             | Tipo       | Descripción                                                    | Estado        |
|------------------|------------|----------------------------------------------------------------|---------------|
| `/`              | Pública    | Página principal con navbar, animaciones y enlace a tiendas.   | ✅ Activa     |
| `/login`         | Pública    | Formulario de inicio de sesión.                                | ✅ Activa     |
| `/register`      | Pública    | Registro de usuarios con Supabase.                             | ✅ Activa     |
| `/stores`        | Protegida  | Listado y gestión de papelerías (requiere sesión activa).      | ✅ Activa     |
| `/stores/new`    | Protegida  | Alta de nueva papelería (CRUD base).                           | ⚙️ En progreso |
| `/about`         | Pública    | Página "Nosotros" (contenido pendiente).                       | 🚧 Pendiente  |
| `/api/debug`     | Privada    | Endpoint interno para depuración de conexión Supabase SSR.     | ✅ Activa     |

---

## 🧭 Reglas de acceso

- Las rutas bajo `/stores/*` requieren autenticación.
- Los usuarios no autenticados son redirigidos a `/login`.
- La sesión se mantiene mediante cookies (`sb-access-token`, `sb-refresh-token`).
- La app usa Supabase SSR helpers (`createServerClient`, `createBrowserClient`).

---

## 🔄 Flujo de usuario (Sprint 1)

1. Usuario accede a `/login` o `/register`.
2. Autenticación gestionada vía Supabase Auth.
3. Tras login exitoso → redirección automática a `/stores`.
4. Desde `/stores`, podrá visualizar o registrar papelerías (según permisos).
5. Navegación global disponible desde el navbar o el sidebar móvil.

---

> 🧱 *Nota:* Este documento se actualiza en cada Sprint.  
> Próximas rutas esperadas en Sprint 2: `/customers`, `/coupons`, `/analytics`.
