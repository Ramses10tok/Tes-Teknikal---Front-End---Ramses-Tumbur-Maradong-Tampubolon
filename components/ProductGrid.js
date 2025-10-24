export default function ProductGrid({ products, loading, onEdit, onDelete }) {
  if (loading) return <div className="py-12 text-center text-slate-500">Memuat produk...</div>
  if (!products || products.length === 0) return <div className="py-12 text-center text-slate-500">Belum ada produk.</div>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
      {products.map(p => (
        <div key={p.id} className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition">
          <div className="card-image mb-4">
            {p.image ? <img src={p.image} alt={p.name} className="object-cover w-full h-full" /> : <div className="text-slate-300">No Image</div>}
          </div>
          <h3 className="text-lg font-semibold text-slate-900">{p.name}</h3>
          <p className="text-slate-600 mt-1">Rp {p.price.toLocaleString()}</p>
          <p className="text-slate-600 mt-1"> {p.stock} </p>
          <div className="mt-4 flex gap-2">
            <button onClick={()=>onEdit(p)} className="flex-1 bg-white border border-slate-200 px-3 py-2 rounded hover:bg-slate-50">Edit</button>
            <button onClick={()=>onDelete(p.id)} className="bg-red-600 text-white px-3 py-2 rounded">Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}
