import './App.css';
import NavBar from './components/NavBar';
import Home from './components/Home';
import Panier from './components/Panier';
import Emprunt from './components/Emprunt';
import { AuthProvider } from './connexion/AuthContext';  // Importer AuthProvider avec l'export nommé
import { Logging, ConnexionState, RouteProtection } from './connexion/exportLogin';  // Importer les composants
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LivresFonctionnalites from './components/LivresFonctionnalites';

function App() {
  return (
    
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          {/* Route non protégée */}
          <Route path="/" element={<Home />} />

          {/* Route de connexion */}
          <Route path="/login" element={<Logging />} />

          {/* Route protégée, nécessite une connexion */}
          <Route
            path="/livres"
            element={
               <RouteProtection>
                <LivresFonctionnalites />
              </RouteProtection>
            }
          />

          <Route
            path="/panier"
            element={
              <RouteProtection>
                <Panier />
              </RouteProtection>
            }
          />

          <Route
            path="/emprunts"
            element={
              <RouteProtection>
                <Emprunt />
              </RouteProtection>
            }
          />

          {/* ConnexionState peut être utilisé ici pour afficher l'état de l'utilisateur */}
          <Route path="/state" element={<ConnexionState />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
// suite à faire :
// - gestion de la création de compte

export default App;
