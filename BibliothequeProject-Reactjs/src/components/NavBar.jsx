import { NavLink } from 'react-router-dom';
import '../stylesCSS/navbar.css';
import { useAuth } from '../connexion/AuthContext'; // Importer useAuth pour accéder à l'état de connexion
import { signOut, SignInMethod } from 'firebase/auth'; // Importer la fonction signOut de Firebase
import { auth } from '../utils/firebase';

const NavBar = () => {
    const { user } = useAuth(); // Récupérer l'utilisateur via useAuth

    // Fonction pour se déconnecter
    const handleLogout = async () => {
        try {
            await signOut(auth); // Déconnexion de Firebase
        } catch (err) {
            console.error("Erreur lors de la déconnexion :", err);
        }
    };

    
    return <>
        <nav>
            <ul>
                <li>
                    <NavLink to="/" activeClassName="active">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/livres" activeClassName="active">Livres</NavLink>
                </li>
                <li>
                    <NavLink to="/panier" activeClassName="active">Panier</NavLink>
                </li>
                <li>
                    <NavLink to="/emprunts" activeClassName="active">Emprunts</NavLink>
                </li>             
                    
                
            </ul>
            {/* Afficher le bouton de déconnexion si l'utilisateur est connecté */}
            {user && (
                        
                        <button onClick={handleLogout}>Se déconnecter</button>
                    
                )}
        </nav>
    </>
}
export default NavBar;
