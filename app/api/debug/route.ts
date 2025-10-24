// app/api/debug/route.ts
import { NextResponse } from "next/server"
import { createClientServer } from "@/lib/auth"

export async function GET() {
  try {
    const supabase = await createClientServer()
    // prueba simple de auth + lectura
    const { data, error } = await supabase.auth.getUser()
    const stores = await supabase.from("Store").select("*").limit(5)

    return NextResponse.json({ user: data ?? null, userError: error ?? null, stores: stores.data ?? null, storesError: stores.error ?? null })
  } catch (err: any) {
    return NextResponse.json({ error: String(err), stack: err?.stack ?? null }, { status: 500 })
  }
}
