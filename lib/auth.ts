// lib/auth.ts
import { cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"
import type { SupabaseClient } from "@supabase/supabase-js"

/**
 * Devuelve un Supabase server client configurado para App Router.
 * Nota: esta función es async para evitar problemas con cookies() en Next.js.
 */
export async function createClientServer(): Promise<SupabaseClient> {
  // Next.js cookies() puede requerir el patrón async en algunos entornos,
  // por eso encaramos la función como async.
  const cookieStore = cookies()

  // createServerClient recibe: supabaseUrl, supabaseKey, { cookies: { get, set, remove } }
  // Adaptamos a la API de next/headers
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name: string) => {
          try {
            return cookieStore.get(name)?.value ?? null
          } catch {
            return null
          }
        },
        set: (name: string, value: string, options) => {
          // next/headers Cookies has .set signature that accepts object
          // but createServerClient expects a function that can set cookie
          // En SSR de Next, cookies().set no devuelve nada, así que adaptamos:
          try {
            // @ts-ignore: using Next.js cookies API
            cookieStore.set({ name, value, ...options })
            return
          } catch {
            return
          }
        },
        remove: (name: string, options) => {
          try {
            // para "remover" ponemos string vacío y opcionalmente maxAge:
            // @ts-ignore
            cookieStore.set({ name, value: "", ...options })
            return
          } catch {
            return
          }
        },
      },
    }
  )
}
