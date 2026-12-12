import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { backend } from '../services/backend';

const TABLES = {
  villes: { label: 'Villes', fields: { name: 'Nom', region: 'Région', image: 'Image (URL)', shortDesc: 'Description' } },
  guides: { label: 'Guides', fields: { prenom: 'Prénom', nom: 'Nom', city: 'Ville', photo: 'Photo (URL)', price: 'Prix (ex: 60€ / demi-journée)' } },
  tours: { label: 'Tours', fields: { titre: 'Titre', lieu: 'Ville', prix: 'Prix (€)', date: 'Date', duree: 'Durée', image: 'Image (URL)', guide_id: 'Guide' } },
};
const btn = 'px-3 py-1 rounded-md border text-sm';
const input = 'w-full rounded-md border border-input bg-background px-3 py-2';

export default function AdminCatalogue() {
  const [t, setT] = useState('villes');
  const [rows, setRows] = useState([]);
  const [guides, setGuides] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const queryClient = useQueryClient();

  const load = async () => {
    try {
      setRows(await backend(`list&t=${t}`));
      setGuides(await backend('list&t=guides'));
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { setForm(null); setError(''); setRows([]); load(); }, [t]);

  const send = async (route, body) => {
    try {
      await backend(`${route}&t=${t}`, body);
      setForm(null); setError('');
      queryClient.invalidateQueries();
      await load();
    } catch (e) { setError(e.message); }
  };

  return (
    <section className="mt-10">
      <div className="flex flex-wrap gap-2 mb-3">
        {Object.entries(TABLES).map(([k, v]) => (
          <button key={k} className={`${btn} ${t === k ? 'bg-primary text-primary-foreground' : ''}`} onClick={() => setT(k)}>{v.label}</button>
        ))}
        <button className={btn} onClick={() => setForm({})}>+ Ajouter</button>
      </div>
      {error && <p className="text-red-600 mb-3">{error}</p>}
      {form && (
        <form className="grid md:grid-cols-2 gap-3 mb-4" onSubmit={(e) => { e.preventDefault(); send('save', form); }}>
          {Object.entries(TABLES[t].fields).map(([k, label]) => {
            const props = { required: true, className: input, value: form[k] ?? '', onChange: (e) => setForm({ ...form, [k]: e.target.value }) };
            return (
              <label key={k} className="text-sm">{label}
                {k === 'guide_id' ? (
                  <select {...props}>
                    <option value="">Choisir un guide</option>
                    {guides.map((g) => <option key={g.id} value={g.id}>{g.prenom} {g.nom}</option>)}
                  </select>
                ) : <input type={k === 'date' ? 'date' : k === 'prix' ? 'number' : 'text'} {...props} />}
              </label>
            );
          })}
          <div className="md:col-span-2 flex gap-2">
            <button className={btn}>Enregistrer</button>
            <button type="button" className={btn} onClick={() => setForm(null)}>Annuler</button>
          </div>
        </form>
      )}
      {rows.map((r) => (
        <div key={r.id} className="flex justify-between items-center gap-3 border-b py-2 text-sm">
          <span>{r.titre || r.name || `${r.prenom} ${r.nom}`}</span>
          <span className="flex gap-2">
            <button className={btn} onClick={() => setForm(r)}>Modifier</button>
            <button className={btn} onClick={() => send('delete', { id: r.id })}>Supprimer</button>
          </span>
        </div>
      ))}
    </section>
  );
}
