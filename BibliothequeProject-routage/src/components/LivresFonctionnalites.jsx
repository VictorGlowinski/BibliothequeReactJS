import { useState, useEffect } from "react";
import Panier from "./Panier";
import Emprunt from "./Emprunt";
import FiltrerLivres from "./FiltrerLivres";
import ListeLivres from "../utils/Livres";
import LivreDetail from "./LivreDetail";
import '../stylesCSS/livres.css';

const Livres = () => {

  // ====================================================================================================
  // ============================ Initialisation des états et des fonctions ============================
  const [livres, setLivres] = useState(() => {
    try {
      const savedLivres = localStorage.getItem('livres');
      return savedLivres ? JSON.parse(savedLivres) : ListeLivres;
    } catch (error) {
      console.error("Error parsing saved livres from localStorage", error);
      return ListeLivres;
    }
    
  });

  const [search, setSearch] = useState("");
  const [panier, setPanier] = useState(() => {
    try {
      const savedPanier = localStorage.getItem('panier');
      return savedPanier ? JSON.parse(savedPanier) : [];
    } catch (error) {
      console.error("Error parsing saved panier from localStorage", error);
      return [];
    }
  });

  const [emprunts, setEmprunts] = useState(() => {
    try {
      const savedEmprunts = localStorage.getItem('emprunts');
      return savedEmprunts ? JSON.parse(savedEmprunts) : [];
    } catch (error) {
      console.error("Error parsing saved emprunts from localStorage", error);
      return [];
    }
  });

  //====================================================================================================
  //============== Fonctionnalités de sauvegarde des données dans le localStorage ======================

  useEffect(() => {
    try {
      localStorage.setItem('livres', JSON.stringify(livres));
    } catch (error) {
      console.error("Error saving livres to localStorage", error);
    }
  }, [livres]);

  useEffect(() => {
    try {
      localStorage.setItem('panier', JSON.stringify(panier));
    } catch (error) {
      console.error("Error saving panier to localStorage", error);
    }
  }, [panier]);

  useEffect(() => {
    try {
      localStorage.setItem('emprunts', JSON.stringify(emprunts));
    } catch (error) {
      console.error("Error saving emprunts to localStorage", error);
    }
  }, [emprunts]);

  
  

  //====================================================================================================
  //============================= Fonctionnalités de gestion du panier =================================
  // Ajouter un livre au panier
  const ajouterAuPanier = (livre) => {
    if (livre.stock === 0) {
      alert('Le livre est en rupture de stock.');
      return;
    }
    const panierLocal = localStorage.getItem('panier');
    const panier = panierLocal ? JSON.parse(panierLocal) : [];
    
    const livreIndex = panier.findIndex(item => item.id === livre.id);
    if (livreIndex !== -1) {
      panier[livreIndex].count += 1;
    } else {
      
      panier.push({ ...livre, count: 1 });
    }

    localStorage.setItem('panier', JSON.stringify(panier));

    alert('Le livre a été ajouté au panier.');
  };
  

  
  


  //====================================================================================================
  //============================= Fonctionnalités de gestion des emprunts ===============================
  // Emprunter un livre
  const emprunter = (livre) => {
    if (livre.disponibiliteEmprunt === 0) {
      alert('Le livre est déjà emprunté.');
      return;
    }

    const dateEmprunt = new Date();
    const dateRetour = new Date();
    dateRetour.setDate(dateRetour.getDate() + 30); // Date de retour après 1 mois

    setEmprunts((prevEmprunts) => {
      const livreExistant = prevEmprunts.find((item) => item.id === livre.id);
      if (livreExistant) {
        return prevEmprunts.map((item) =>
          item.id === livre.id ? { ...item, count: item.count + 1, dateEmprunt: dateEmprunt.toISOString().split('T')[0], dateRetour: dateRetour.toISOString().split('T')[0] } : item
        );
      } else {
        return [...prevEmprunts, { ...livre, count: 1, dateEmprunt: dateEmprunt.toISOString().split('T')[0], dateRetour: dateRetour.toISOString().split('T')[0] }];
      }
    });

    // Réduire la disponilité du livre
    setLivres((prevLivres) =>
      prevLivres.map((item) =>
        item.id === livre.id ? { ...item, disponibiliteEmprunt: 0} : item
      )
    );
  };

  // Rendre un livre
  const rendre = (livreId) => {
    const livre = emprunts.find((item) => item.id === livreId);
    setEmprunts((prevEmprunts) => prevEmprunts.filter((livre) => livre.id !== livreId));
    setLivres((prevLivres) =>
      prevLivres.map((item) =>
        item.id === livre.id ? { ...item, disponibiliteEmprunt: 1} : item
      )
    );
  };

  // Prolonger la date de retour d'un livre
  const prolonger = (livreId, newDateRetour) => {
    setEmprunts((prevEmprunts) =>
      prevEmprunts.map((livre) =>
        livre.id === livreId ? { ...livre, dateRetour: newDateRetour } : livre
      )
    );
  };

  //====================================================================================================
  //============================= Fonctionnalités de rafraîchissement de la liste =======================
  // Rafraîchir la liste des livres
  const rafraichirListe = () => {
    setLivres(ListeLivres);
  };

  //====================================================================================================
  //============================= Fonctionnalités de mise à jour du stock ===============================
  //Test de la fonctionnalité de mettre à 100 le stock d'un livre
  const mettreA100 = (livre) => {
    setLivres((prevLivres) =>
      prevLivres.map((item) =>
        item.id === livre.id ? { ...item, stock: 100 } : item
      )
    );
  }

  const mettreA0 = (livre) => {
    setLivres((prevLivres) =>
      prevLivres.map((item) =>
        item.id === livre.id ? { ...item, stock: 0 } : item
      )
    );
  }



  return (
    <>
      <h2>Liste des livres</h2>
      <input
        type="text"
        placeholder="Rechercher un livre"
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <FiltrerLivres livres={livres} setLivres={setLivres} />
      <div className="div-boutons-affichage">
      <button onClick={() => rafraichirListe()} className="bouton-afficher-tous-les-livres">Afficher tous les livres</button>
      
      </div>
      <table>
        <thead>
          <tr>
            <th>Titre</th>
            <th>Auteur</th>
            <th>Genre</th>
            <th>Maison d&apos;édition</th>
            <th>Date de parution</th>
            <th>Prix d&apos;achat</th>
            <th>Stock</th>
            <th>Prix d&apos;emprunt</th>
            <th>Disponibilité d&apos;emprunt</th>
          </tr>
        </thead>
        <tbody>
          {livres
            .filter(
              (livre) =>
                livre.titre.toLowerCase().includes(search.toLowerCase()) ||
                livre.auteur.toLowerCase().includes(search.toLowerCase()) ||
                livre.genre.toLowerCase().includes(search.toLowerCase()) ||
                livre.maisonEdition.toLowerCase().includes(search.toLowerCase()) ||
                livre.datePerution.toLowerCase().includes(search.toLowerCase())
            )
            .map((livre) => (
              <tr key={livre.id}>
                <td>{livre.titre}</td>
                <td>{livre.auteur}</td>
                <td>{livre.genre}</td>
                <td>{livre.maisonEdition}</td>
                <td>{livre.datePerution}</td>
                <td>{parseFloat(livre.prix).toFixed(2)} CHF</td>
                <td>{livre.stock}</td>
                <td>{parseFloat(livre.prixEmprunt).toFixed(2)} CHF</td>
                <td>{livre.disponibiliteEmprunt === 1 ? "Disponible" : "En cours d'emprunt"}</td>
                <td className="action-column">
                  <button onClick={() => ajouterAuPanier(livre)}>Ajouter au panier</button>
                  <button onClick={() => { emprunter(livre)}}>Emprunter</button>
                  <br />
                  <button onClick={() => mettreA100(livre)}>100</button>
                  <button onClick={() => mettreA0(livre)}>0</button>
                  <LivreDetail livre={livre} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      

      <h2>Emprunts</h2>
      <Emprunt emprunts={emprunts} rendre={rendre} prolonger={prolonger} />
    </>
  );
};

export default Livres;