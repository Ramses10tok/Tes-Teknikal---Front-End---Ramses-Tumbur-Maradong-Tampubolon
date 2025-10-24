import { useState, useEffect } from 'react';

export default function ProductModal({ onClose, onSave, products, editing }) {
  const [form, setForm] = useState({ name:'', price:'', stock:'', imagePreview:'' });
  const [error, setError] = useState('');

  useEffect(()=> {
    if (editing) {
      setForm({
        name: editing.name || '',
        price: editing.price ?? '',
        stock: editing.stock ?? '',
        imagePreview: editing.image || ''
      });
    } else {
      setForm({ name:'', price:'', stock:'', imagePreview:'' })
    }
    setError('');
  }, [editing]);

  const handleChange = (e) => setForm(p=>({ ...p, [e.target.name]: e.target.value }));

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ()=> setForm(p=>({ ...p, imagePreview: reader.result }));
    reader.readAsDataURL(file);
  };

  const validate = ()=> {
    if (!form.name || form.name.trim()==='' || form.price==='' || form.stock==='') return 'Semua input wajib diisi!'; // Input tidak boleh kosong 
    if (Number(form.price) <= 0 || Number(form.stock) <= 0) return 'Harga dan stok harus positif!'; // stok harus positif
    const dup = products.some(p => p.name.toLowerCase() === form.name.trim().toLowerCase() && p.id !== editing?.id);
    if (dup) return 'Nama produk sudah ada!'; // Nama tdak boleh sama
    return '';
  }

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    onSave({ name: form.name.trim(), price: Number(form.price), stock: Number(form.stock), image: form.imagePreview || '' });
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 modal-backdrop">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-xl p-6">
        <h3 className="text-xl font-semibold text-brand-900 mb-3">{editing ? 'Edit Produk' : 'Tambah Produk'}</h3>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-sm text-slate-600">Nama</label>
            <input name="name" value={form.name} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm text-slate-600">Harga</label>
              <input name="price" value={form.price} onChange={handleChange} type="number" className="border p-2 rounded w-full" />
            </div>
            <div>
              <label className="text-sm text-slate-600">Stok</label>
              <input name="stock" value={form.stock} onChange={handleChange} type="number" className="border p-2 rounded w-full" />
            </div>
          </div>
          <div>
            <label className="text-sm text-slate-600">Gambar</label>
            <input type="file" accept="image/*" onChange={handleFile} className="mt-1" />
          </div>
          {form.imagePreview && (
            <div className="mt-2 w-48 h-48 overflow-hidden rounded">
              <img src={form.imagePreview} alt="preview" className="object-cover w-full h-full" />
            </div>
          )}
          {error && <div className="text-red-600">{error}</div>}
          <div className="flex justify-end gap-2 mt-3">
            <button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded">Batal</button>
            <button type="submit" className="bg-brand-900 text-white px-4 py-2 rounded">{editing ? 'Simpan' : 'Tambah'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
