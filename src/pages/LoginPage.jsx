import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { state } = useLocation();

  // Rediriger vers la page d'accueil si l'utilisateur est déjà connecté
  React.useEffect(() => {
    if (user) navigate(user.role === 'admin' ? '/admin' : state?.from || '/mes-reservations', { replace: true });
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Atlas<span className="text-accent">Voyage</span>
          </h1>
          <p className="text-muted-foreground">
            Connectez-vous pour accéder à votre compte
          </p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-gray-600">
          Vous n'avez pas de compte ?{' '}
          <Link to="/register" state={state} className="font-medium text-blue-600 hover:text-blue-500">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
