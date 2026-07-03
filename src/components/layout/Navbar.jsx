import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/products">Productos</Link>
        <Link to="/contacts">Contactos</Link>
      </div>
      <div className="row">
        {user ? (
          <>
            <span>{user.email}</span>
            <button className="secondary" onClick={() => logout()}>Cerrar sesión</button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
      </div>
    </nav>
  );
}
