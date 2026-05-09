interface Store {
  id: string
  name: string
  address: string
  category: 'thrift' | 'vintage' | 'consignment'
  distance: number
}

function StoreCard({ store }: { store: Store }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-semibold text-gray-900">{store.name}</h2>
          <p className="text-sm text-gray-500 mt-1">{store.address}</p>
        </div>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
          {store.category}
        </span>
      </div>
      <p className="text-sm text-blue-600 mt-2">{store.distance} km away</p>
    </div>
  )
}

const mockStores: Store[] = [
  {
    id: '1',
    name: 'Goodwill - Lamar',
    address: '2122 E Ben White Blvd, Austin TX',
    category: 'thrift',
    distance: 1.2,
  },
  {
    id: '2',
    name: 'Uptown Cheapskate',
    address: '2438 W Anderson Ln, Austin TX',
    category: 'consignment',
    distance: 3.4,
  },
  {
    id: '3',
    name: 'Blue Velvet Vintage',
    address: '217 E 6th St, Austin TX',
    category: 'vintage',
    distance: 2.1,
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Thrift Finder 🛍️</h1>
      <div className="flex flex-col gap-4 max-w-md">
        {mockStores.map(store => (
          <StoreCard key={store.id} store={store} />
        ))}
      </div>
    </div>
  )
}