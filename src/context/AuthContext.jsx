import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Vérifier le localStorage au chargement pour l'utilisateur actuellement connecté
    const storedCurrentUser = localStorage.getItem('currentUser');
    if (storedCurrentUser) {
      setUser(JSON.parse(storedCurrentUser));
    }
  }, []);

  const login = async (email, password) => {
    // Dans un vrai projet, vous devriez appeler votre API backend

    let allRegisteredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    let foundUser;

    // Vérifier les comptes admin et utilisateur prédéfinis
    if (email === 'admin@example.com' && password === 'admin123') {
      foundUser = {
        id: '1',
        email,
        role: 'admin',
      };
    } else if (email === 'user@example.com' && password === 'user123') {
      foundUser = {
        id: '2',
        email,
        role: 'user',
      };
    } else {
      // Chercher dans les utilisateurs enregistrés via localStorage
      foundUser = allRegisteredUsers.find((u) => u.email === email);

      if (!foundUser) {
        // Si l'utilisateur n'est pas trouvé, simuler une nouvelle inscription
        const newUserId = `user-${Date.now()}`; // ID unique pour la simulation
        const newUserData = {
          id: newUserId,
          email,
          role: 'user', // Les nouveaux comptes sont des utilisateurs standard
        };
        allRegisteredUsers.push(newUserData);
        localStorage.setItem('registeredUsers', JSON.stringify(allRegisteredUsers));
        foundUser = newUserData;
      } else {
        // Pour les utilisateurs existants, simuler la vérification du mot de passe.
        // Actuellement, nous ne stockons pas les mots de passe. Dans un vrai projet, vous le vérifieriez.
        // Pour cette simulation, si l'email existe, on considère que le mot de passe est bon.
      }
    }

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
    } else {
      throw new Error("Identifiants invalides ou erreur d'inscription.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser'); // Effacer l'utilisateur actuel du localStorage
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
