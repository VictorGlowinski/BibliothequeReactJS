// RouteProtection.jsx

import React from "react";
import { Navigate } from "react-router-dom"; // Importation du composant pour rediriger l'utilisateur
import { useAuth } from "./AuthContext"; // Importation du hook personnalisé pour accéder au contexte d'authentification

// Composant pour protéger une route nécessitant un utilisateur authentifié
const RouteProtection = ({ children }) => {
  const { user } = useAuth(); // Récupération de l'utilisateur connecté via le contexte d'authentification
  console.log("user", user); // Log pour vérifier l'état de l'utilisateur dans la console (utile pour le débogage)

  // Si aucun utilisateur n'est connecté, redirige vers la page de connexion
  if (!user) {
    return <Navigate to="/login" />; // Composant de redirection de react-router-dom
  }

  // Si l'utilisateur est connecté, affiche les enfants (le contenu protégé de la route)
  return children;
};

export default RouteProtection; // Exportation du composant pour utilisation dans l'application
