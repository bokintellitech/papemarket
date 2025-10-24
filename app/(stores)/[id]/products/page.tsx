import { createClientServer } from "@/lib/auth"
import Link from "next/link"

export default async function StoreProducts({ params }: { params: { id: string } }) {
  const supabase = createClientServer()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return <p className="text-center mt-10">Inicia sesión para continuar.</p>

  const { data: store } = await supabase.from("Store").select("*").eq("id", params.id).single()
  const { data: products } = await supabase.from("Product").select("*").eq("storeId", params.id)

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-yellow-600">
          Productos de {store?.name}
        </h1>
        <Link
          href={`/stores/${params.id}/products/new`}
          className="bg-gradient-to-r from-pink-400 to-yellow-400 text-white px-4 py-2 rounded-lg"
        >
          + Agregar producto
        </Link>
      </div>

      {products?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={p.imageUrl || "/placeholder.png"}
                alt={p.name}
                className="h-40 w-full object-cover rounded-lg mb-3"
              />
              <h2 className="font-semibold text-lg text-gray-800">{p.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{p.description}</p>
              <p className="font-bold text-pink-500 mb-3">${p.price}</p>
              <Link
                href={`/stores/${params.id}/products/${p.id}/edit`}
                className="text-yellow-500 hover:underline"
              >
                Editar
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">Aún no hay productos registrados.</p>
      )}
    </div>
  )
}
