import { useEffect, useState } from 'react';
import { createProduct, deleteProduct, getProducts, updateProduct } from '../services/productsService';

const initialState = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: '',
  image: '',
};

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialState);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch {
      setError('No se pudieron cargar los productos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(initialState);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      if (editingId) {
        await updateProduct(editingId, payload);
        setSuccess('Producto actualizado correctamente.');
      } else {
        await createProduct(payload);
        setSuccess('Producto creado correctamente.');
      }
      resetForm();
      await loadProducts();
    } catch {
      setError('Error al guardar el producto.');
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      stock: product.stock?.toString() || '',
      category: product.category || '',
      image: product.image || '',
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setSuccess('Producto eliminado.');
      await loadProducts();
    } catch {
      setError('No se pudo eliminar el producto.');
    }
  };

  return (
    <div>
      <h1>Productos</h1>
      <div className="grid">
        <div className="card">
          <h3>{editingId ? 'Editar producto' : 'Nuevo producto'}</h3>
          <form onSubmit={handleSubmit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" required />
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Descripción" required />
            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Precio" required />
            <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="Stock" required />
            <input name="category" value={form.category} onChange={handleChange} placeholder="Categoría" required />
            <input name="image" value={form.image} onChange={handleChange} placeholder="URL de imagen" />
            <div className="row">
              <button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</button>
              <button type="button" className="secondary" onClick={resetForm}>Limpiar</button>
            </div>
          </form>
          {error ? <p className="error">{error}</p> : null}
          {success ? <p className="success">{success}</p> : null}
        </div>
        <div className="card">
          <h3>Listado de productos</h3>
          {loading ? <p className="status">Cargando productos...</p> : null}
          <div className="list">
            {products.map((product) => (
              <div key={product.id} className="item">
                <div className="row">
                  <strong>{product.name}</strong>
                  <span>${product.price}</span>
                </div>
                <p className="muted">{product.description}</p>
                <p className="status">Stock: {product.stock} | Categoría: {product.category}</p>
                <div className="row">
                  <button className="secondary" onClick={() => handleEdit(product)}>Editar</button>
                  <button className="danger" onClick={() => handleDelete(product.id)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
