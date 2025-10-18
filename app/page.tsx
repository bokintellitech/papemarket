import StoreCard from "./components/StoreCard"

const mockStores = [
  {
    id: "1",
    name: "Papelería Davi",
    description: "Tu mejor opción en útiles escolares y de oficina",
    address: "Av. Central 123",
    phoneWhatsapp: "+521234567890",
  },
  {
    id: "2",
    name: "Papelería Lupita",
    description: "Gran variedad de productos escolares y regalos",
    address: "Calle Reforma 45",
    phoneWhatsapp: "+521987654321",
  },
  {
    id: "3",
    name: "Papelería La Unión",
    description: "Productos escolares y regalos a un Excelente precio",
    address: "Calle San Juan de los Lagos 45",
    phoneWhatsapp: "+521987654321",
  },
  {
    id: "4",
    name: "Papelería Cuaderno Feliz",
    description: "Todo para la escuela y la oficina",
    address: "Calle Reforma 45",
    phoneWhatsapp: "+521987654321",
  }
]

export default function Home() {
  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {mockStores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </section>
  )
}
