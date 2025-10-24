import { createClientServer } from "@/lib/auth"

export default async function sitemap() {
  const supabase = await createClientServer()
  const { data: stores } = await supabase.from("Store").select("id, name, createdAt, updatedAt:createdAt")
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL

  const urls = [
    { loc: '/', lastmod: new Date().toISOString() },
  ]

  if (stores) {
    for (const s of stores) {
      urls.push({
        loc: `${baseUrl}/store/${s.id}`,
        lastmod: s.updatedAt || s.createdAt || new Date().toISOString()
      })
    }
  }

  return urls.map(u => ({
    url: u.loc,
    lastModified: u.lastmod,
  }))
}
