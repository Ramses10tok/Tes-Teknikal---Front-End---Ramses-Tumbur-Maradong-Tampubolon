import { useState, useEffect } from 'react'
// import Navbar from '../components/Navbar'
import Hero from '../components/HeroSection'
import ProductGrid from '../components/ProductGrid'
import ProductModal from '../components/ProductModal'
import Footer from '../components/Footer'

const DUMMY = [
  { id: 1, name: 'Mobil', price: 35000, stock: 10, image: '/images/mobil.jpg', rating:3},
  { id: 2, name: 'Motor', price: 120000, stock: 5, image: '/images/spd.jpg', rating:3},
  { id: 3, name: 'Ontel', price: 120000, stock: 8, image: '/images/ontel.png', rating :5},
  { id: 4, name: 'truck', price: 110000, stock: 15, image: '/images/truck.png', rating:2}
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')
  const [sortOpt, setSortOpt] = useState('default')

  useEffect(()=> {
    setTimeout(()=> { setProducts(DUMMY); setLoading(false) }, 400)
  },[])

  useEffect(()=> {
    const t = setTimeout(()=> {
      let list = products.filter(p=> p.name.includes(search))
      if (sortOpt === 'price-asc') list = [...list].sort((a,b)=>a.price-b.price)
      if (sortOpt === 'price-desc') list = [...list].sort((a,b)=>b.price-a.price)
      setFiltered(list)
    }, 300)
    return ()=> clearTimeout(t)
  },[search, products, sortOpt])

  const openAdd = ()=> { setEditing(null); setModalOpen(true) }
  const openEdit = (p)=> { setEditing(p); setModalOpen(true) }

  const saveProduct = (item)=> {
    if (editing) {
      setProducts(prev => prev.map(p => p.id === editing.id ? { ...p, ...item, id: editing.id } : p))
    } else {
      setProducts(prev => [{ ...item, id: Date.now(), rating: 4 }, ...prev])
    }
    setModalOpen(false)
    setEditing(null)
  }

  const deleteProduct = (id)=> {
    if (!confirm('Hapus produk ini?')) return
    setProducts(prev => prev.filter(p=> p.id !== id))
  }

  return (
    <>
      {/* <Navbar /> */}
      <Hero title="Daftar Produk Elegan" subtitle="Koleksi terbaik, tampil elegan." onAdd={openAdd} />
      <main className="container">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex gap-2">
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari produk..." className="border p-2 rounded w-72" />
            <select value={sortOpt} onChange={e=>setSortOpt(e.target.value)} className="border p-2 rounded">
              <option value="default">Urutkan</option>
              <option value="price-asc">Harga Termurah</option>
              <option value="price-desc">Harga Termahal</option>
            </select>
          </div>
          <div className="hidden sm:block"></div>
        </div>

        <ProductGrid products={filtered} loading={loading} onEdit={openEdit} onDelete={deleteProduct} />

      </main>
      <Footer />
      {modalOpen && <ProductModal onClose={()=>{setModalOpen(false); setEditing(null)}} onSave={saveProduct} products={products} editing={editing} />}
    </>
  )
}
