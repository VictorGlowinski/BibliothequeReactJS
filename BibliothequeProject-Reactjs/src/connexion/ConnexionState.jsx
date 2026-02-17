// ConnexionState.jsx
import React from "react";
import { useAuth } from "./AuthContext"; // Importation du hook personnalisé pour accéder au contexte d'authentification

const ConnexionState = () => {
  // Extraction de l'utilisateur actuellement authentifié depuis le contexte
  const { user } = useAuth();

  return (
    <div>
      {user ? ( 
        // Affichage de l'email de l'utilisateur si une session est active
        <p>Utilisateur connecté : {user.email}</p>
      ) : (
        // Message si aucun utilisateur n'est connecté
        <p>Aucun utilisateur connecté</p>
      )}
    </div>
  );
};

export default ConnexionState; // Exportation du composant pour utilisation dans l'application
