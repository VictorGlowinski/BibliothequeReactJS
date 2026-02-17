import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";

// Création du contexte d'authentification
const AuthContext = createContext();

// Fournisseur d'authentification (AuthProvider) pour encapsuler l'application ou ses parties
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // État pour stocker l'utilisateur actuellement authentifié

  useEffect(() => {
    // Inscription à l'état de connexion/déconnexion de Firebase Auth
    const unsubscribe = onAuthStateChanged(auth, setUser);
    
    // Nettoyage : désinscription lors du démontage du composant
    return () => unsubscribe();
  }, []);

  return (
    // Fournit l'utilisateur actuel au reste de l'application via le contexte
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour accéder facilement au contexte d'authentification
export const useAuth = () => useContext(AuthContext);
