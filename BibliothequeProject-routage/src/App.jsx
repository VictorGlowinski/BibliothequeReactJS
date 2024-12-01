
import './App.css'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Panier from './components/Panier'
import Emprunt from './components/Emprunt'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LivresFonctionnalites from './components/LivresFonctionnalites'


function App() {

  return <>
  <h1>Bienvenue sur Bibliotheque.ch</h1>
  <Router>
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/livres" element={<LivresFonctionnalites />} />
      <Route path="/panier" element={<Panier/>} />
      <Route path="/emprunts" element={<Emprunt />} />
    </Routes>
  </Router>
  
  </>
}

export default App
