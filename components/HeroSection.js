export default function Hero({ title, subtitle, onAdd }) {
  return (
    <section className="bg-white">
      <div className="container text-center py-12">
        {/* <h2 className="text-sm uppercase tracking-wide text-slate-500">Featured</h2> */}
        <h1 className="text-4xl font-extrabold text-brand-900 my-3">{title}</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
        <div className="mt-6">
          <button onClick={onAdd} className="bg-brand-900 text-white px-6 py-3 rounded-md hover:bg-brand-700">Tambah Produk</button>
        </div>
      </div>
    </section>
  )
}
