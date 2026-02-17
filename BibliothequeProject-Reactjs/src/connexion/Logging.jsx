import React, { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useAuth } from "./AuthContext"; // Importation du hook pour accéder au contexte d'authentification

const Logging = () => {
  const { user } = useAuth(); // Récupération de l'utilisateur connecté via le contexte
  const [email, setEmail] = useState(""); // État pour l'email
  const [password, setPassword] = useState(""); // État pour le mot de passe
  const [confirmPassword, setConfirmPassword] = useState(""); // État pour la confirmation du mot de passe lors de l'inscription
  const [error, setError] = useState(""); // État pour afficher les erreurs
  const [isSignUp, setIsSignUp] = useState(false); // État pour basculer entre connexion et inscription

  // Gérer la connexion
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password); // Connexion avec Firebase
    } catch (err) {
      setError("Échec de la connexion : " + err.message); // Affichage de l'erreur en cas d'échec
    }
  };

  // Gérer l'inscription
  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas"); // Vérification des mots de passe
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password); // Création du compte avec Firebase
      setIsSignUp(false); // Retour à l'écran de connexion après l'inscription
      setError(""); // Réinitialisation des erreurs
    } catch (err) {
      setError("Erreur lors de l'inscription : " + err.message); // Affichage de l'erreur en cas d'échec
    }
  };

  // Gérer la déconnexion
  const handleLogout = async () => {
    try {
      await signOut(auth); // Déconnexion avec Firebase
    } catch (err) {
      setError("Échec de la déconnexion : " + err.message); // Affichage de l'erreur en cas d'échec
    }
  };

  return (
    <div>
      {user ? ( // Si l'utilisateur est connecté
        <div>
          <p>Bienvenue, {user.email}</p>
          <button onClick={handleLogout}>Se déconnecter</button> {/* Bouton de déconnexion */}
        </div>
      ) : ( // Si aucun utilisateur n'est connecté
        <div>
          <h2>{isSignUp ? "Créer un compte" : "Connexion"}</h2>
          {error && <p style={{ color: "red" }}>{error}</p>} {/* Affichage des erreurs */}

          {/* Champ pour l'email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {/* Champ pour le mot de passe */}
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Champ de confirmation du mot de passe (uniquement pour l'inscription) */}
          {isSignUp && (
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          )}

          {/* Bouton pour la connexion ou l'inscription */}
          {isSignUp ? (
            <button onClick={handleSignUp}>Créer un compte</button>
          ) : (
            <button onClick={handleLogin}>Se connecter</button>
          )}

          {/* Bouton pour basculer entre connexion et inscription */}
          <button onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Déjà un compte ? Se connecter" : "Pas de compte ? Créer un"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Logging; // Exportation du composant pour utilisation dans l'application
