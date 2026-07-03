import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h1>Panel principal</h1>
      <p className="muted">Gestiona productos y solicitudes de contacto desde aquí.</p>
      <div className="grid">
        <div className="card">
          <h3>Productos</h3>
          <p>Administra inventario, precios, stock y categorías.</p>
          <Link to="/products"><button>Ir a productos</button></Link>
        </div>
        <div className="card">
          <h3>Solicitudes</h3>
          <p>Revisa y actualiza el estado de los contactos recibidos.</p>
          <Link to="/contacts"><button>Ir a solicitudes</button></Link>
        </div>
      </div>
    </div>
  );
}
