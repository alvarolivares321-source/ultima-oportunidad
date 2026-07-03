import { useEffect, useState } from 'react';
import { createContactRequest, deleteContactRequest, getContactRequests, updateContactRequest } from '../services/contactService';

const initialState = {
  name: '',
  email: '',
  phone: '',
  message: '',
  status: 'pendiente',
};

export default function ContactsPage() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await getContactRequests();
      setRequests(data);
    } catch {
      setError('No se pudieron cargar las solicitudes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await createContactRequest(form);
      setSuccess('Solicitud enviada correctamente.');
      setForm(initialState);
      await loadRequests();
    } catch {
      setError('Error al guardar la solicitud.');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateContactRequest(id, { status });
      setSuccess('Estado actualizado.');
      await loadRequests();
    } catch {
      setError('No se pudo actualizar el estado.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteContactRequest(id);
      setSuccess('Solicitud eliminada.');
      await loadRequests();
    } catch {
      setError('No se pudo eliminar la solicitud.');
    }
  };

  return (
    <div>
      <h1>Solicitudes de contacto</h1>
      <div className="grid">
        <div className="card">
          <h3>Nueva solicitud</h3>
          <form onSubmit={handleSubmit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" required />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Correo" required />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono" />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Mensaje" required />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pendiente">Pendiente</option>
              <option value="atendido">Atendido</option>
              <option value="rechazado">Rechazado</option>
            </select>
            <button type="submit">Enviar solicitud</button>
          </form>
          {error ? <p className="error">{error}</p> : null}
          {success ? <p className="success">{success}</p> : null}
        </div>
        <div className="card">
          <h3>Solicitudes registradas</h3>
          {loading ? <p className="status">Cargando solicitudes...</p> : null}
          <div className="list">
            {requests.map((request) => (
              <div key={request.id} className="item">
                <div className="row">
                  <strong>{request.name}</strong>
                  <span className="status">{request.status}</span>
                </div>
                <p className="muted">{request.email}</p>
                <p>{request.message}</p>
                <div className="row">
                  <select value={request.status} onChange={(e) => handleStatusChange(request.id, e.target.value)}>
                    <option value="pendiente">Pendiente</option>
                    <option value="atendido">Atendido</option>
                    <option value="rechazado">Rechazado</option>
                  </select>
                  <button className="danger" onClick={() => handleDelete(request.id)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
