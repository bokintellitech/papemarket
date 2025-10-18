import { cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"

export const createClientServer = async () => {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      // Cast Next.js cookie store to any to satisfy Supabase's expected cookie methods type
      cookies: cookieStore as any,
    }
  )
}
