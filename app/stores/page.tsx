import { createClientServer } from "@/lib/auth"
import Link from "next/link"

export default async function StoresPage() {
  const supabase = createClientServer()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <div className="text-center mt-20 text-gray-600">
        Debes iniciar sesión para ver tus papelerías.
        <Link href="/login" className="text-pink-500 block mt-2">Ir al login</Link>
      </div>
    )
  }

  const { data: stores } = await supabase
    .from("Store")
    .select("*")
    .eq("ownerId", user.id)

  return (
    <section className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-yellow-600">Mis Papelerías</h1>
        <Link
          href="/stores/new"
          className="bg-gradient-to-r from-yellow-400 to-pink-400 text-white px-4 py-2 rounded-lg"
        >
          + Nueva
        </Link>
      </div>

      {stores?.length ? (
        <ul className="space-y-4">
          {stores.map((store) => (
            <li
              key={store.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-md flex justify-between"
            >
              <div>
                <h2 className="font-semibold text-lg">{store.name}</h2>
                <p className="text-sm text-gray-500">{store.address}</p>
              </div>
              <Link
                href={`/stores/${store.id}/edit`}
                className="text-pink-500 font-medium hover:underline"
              >
                Editar
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-center mt-10">No tienes papelerías registradas aún.</p>
      )}
    </section>
  )
}
