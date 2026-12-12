import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const [form, setForm] = useState({ nom: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { state } = useLocation();
  const { register, user } = useAuth();

  useEffect(() => {
    if (user) navigate(state?.from || '/mes-reservations', { replace: true });
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    try { await register(form); } catch (err) { setError(err.message); }
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto px-6 pt-28 pb-16 space-y-4">
      <h1 className="text-2xl font-bold">Créer un compte</h1>
      {error && <p className="text-red-600">{error}</p>}
      {[['nom', 'Nom complet', 'text'], ['email', 'Email', 'email'], ['password', 'Mot de passe (8 min.)', 'password']].map(([k, label, type]) => (
        <label key={k} className="block text-sm">{label}
          <input type={type} required minLength={k === 'password' ? 8 : undefined} value={form[k]}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2" />
        </label>
      ))}
      <button className="morocco-button w-full py-2">S'inscrire</button>
      <Link to="/login" state={state} className="block text-center text-sm underline">Déjà un compte ? Se connecter</Link>
    </form>
  );
}
