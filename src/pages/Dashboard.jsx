import { useEffect, useState } from 'react';
import AdminCatalogue from '../components/AdminCatalogue';
import { backend } from '../services/backend';

const btn = 'px-3 py-1 rounded-md border text-sm mr-2';

export default function Dashboard({ admin }) {
  const [rows, setRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setRows(await backend('reservations'));
      if (admin) setUsers(await backend('users'));
      setError('');
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { load(); }, [admin]);

  const act = async (route, body) => {
    try { await backend(route, body); await load(); } catch (e) { setError(e.message); }
  };

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      <h1 className="text-2xl font-bold mb-4">{admin ? 'Espace admin' : 'Mes réservations'}</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead><tr className="border-b">
            {['Réservation', 'Client', 'Date', 'Pers.', 'Statut'].map((h) => <th key={h} className="p-2">{h}</th>)}
            {admin && <th className="p-2">Actions</th>}
          </tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="p-2">{r.item_name}</td>
                <td className="p-2">{r.nom}<br />{r.email}<br />{r.phone}</td>
                <td className="p-2">{r.date_souhaitee}</td>
                <td className="p-2">{r.participants}</td>
                <td className="p-2">{r.statut}</td>
                {admin && <td className="p-2 whitespace-nowrap">
                  <button className={btn} onClick={() => act('status', { id: r.id, statut: 'Confirmée' })}>Confirmer</button>
                  <button className={btn} onClick={() => act('status', { id: r.id, statut: 'Annulée' })}>Annuler</button>
                </td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && !error && <p className="p-2 text-muted-foreground">Aucune réservation.</p>}
      {admin && <>
        <AdminCatalogue />
        <h2 className="text-xl font-bold mt-10 mb-3">Utilisateurs</h2>
        {users.map((u) => (
          <div key={u.id} className="flex justify-between gap-4 border-b py-2 text-sm">
            <span>{u.nom} ({u.email}), {u.role}</span>
            {u.role === 'user' && <button className={btn} onClick={() =>
              act('delete_user', { id: u.id })}>Supprimer (avec ses réservations)</button>}
          </div>
        ))}
      </>}
    </div>
  );
}
