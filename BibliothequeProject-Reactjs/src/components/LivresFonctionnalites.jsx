import { useState, useEffect } from "react";
import Panier from "./Panier";
import Emprunt from "./Emprunt";
import FiltrerLivres from "./FiltrerLivres";
import ListeLivres from "../utils/Livres";
import LivreDetail from "./LivreDetail";
import '../stylesCSS/livres.css';
import { app } from '../utils/firebase';
import { getFirestore, collection, addDoc,getDocs, doc, updateDoc, getDoc, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const Livres = () => {
  const db = getFirestore(app);

  // États
  const [livres, setLivres] = useState([]);
  const [search, setSearch] = useState("");
  const [panier, setPanier] = useState([]);
  const [emprunts, setEmprunts] = useState([]);
  
 
  const fetchLivres = async () => {
    try {
      const livresCollection = collection(db, "Livres");
      console.log("Connexion reussie")
      const querySnapshot = await getDocs(livresCollection);
      console.log(querySnapshot)
      const fetchedLivres = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLivres(fetchedLivres);
    } catch (error) {
      console.error("Erreur lors de la récupération des livres depuis Firebase", error);
    }
  };

  // Utilisation de useEffect pour charger les livres lors du premier rendu
  useEffect(() => {
    fetchLivres();
  }, []);

  // Ajouter un livre au panier

  const ajouterAuPanier = async (livre) => {
    try {
      const auth = getAuth();
      const userId = auth.currentUser ? auth.currentUser.uid : null;
  
      if (!userId) {
        alert("Vous devez être connecté pour ajouter un livre au panier.");
        return;
      }
  
      const livreDansPanier = panier.find((item) => item.id === livre.id);
  
      if (livre.stock === 0) {
        alert("Le stock est insuffisant pour ce livre.");
        return;
      }
  
      // Mise à jour du panier local
      if (livreDansPanier) {
        // Vérifier si la quantité dépasse le stock
        if (livreDansPanier.count < livre.stock) {
          setPanier((prev) =>
            prev.map((item) =>
              item.id === livre.id
                ? { ...item, count: item.count + 1 }
                : item
            )
          );
        } else {
          alert("Quantité maximum atteinte pour ce livre.");
        }
      } else {
        setPanier((prev) => [...prev, { ...livre, count: 1 }]);
      }
  
      // Mise à jour du panier dans Firestore
      const panierCollection = collection(db, "Panier");
      if (livreDansPanier) {
        // Utiliser updateDoc pour augmenter la quantité
        const panierDocRef = doc(panierCollection, livreDansPanier.id);
        await updateDoc(panierDocRef, {
          count: livreDansPanier.count + 1,
        });
      } else {
        // Utiliser addDoc pour ajouter un nouveau livre au panier
        await addDoc(panierCollection, {
          ...livre,
          count: 1,
          userId: userId,
        });
      }
  
      alert("Le livre a été ajouté au panier.");
    } catch (error) {
      console.error("Erreur lors de l'ajout au panier", error);
    }
  };
  


  const emprunter = async (livre) => {
    if (livre.disponibiliteEmprunt === 0) {
      alert("Le livre est déjà emprunté.");
      return;
    }
  
    if (!livre.titre) {
      console.error("Le champ 'titre' du livre est manquant ou indéfini.");
      return;
    }
  
    const dateEmprunt = new Date();
    const dateRetour = new Date();
    dateRetour.setDate(dateRetour.getDate() + 30);
  
    try {
      console.log(livre); // Inspecter l'objet livre
  
      // Recherche du livre dans Firestore par son titre
      const livresCollection = collection(db, "Livres");
      const q = query(livresCollection, where("titre", "==", livre.titre));
      const querySnapshot = await getDocs(q);
  
      if (querySnapshot.empty) {
        console.error(`Aucun livre trouvé avec le titre : ${livre.titre}`);
        return;
      }
  
      // Mise à jour de la disponibilité dans Firestore
      const livreDoc = querySnapshot.docs[0].ref;
      await updateDoc(livreDoc, { disponibiliteEmprunt: 0 });
  
      // Ajout des informations d'emprunt dans la collection Emprunts
      const empruntCollection = collection(db, "Emprunts");
      await addDoc(empruntCollection, {
        ...livre,
        dateEmprunt: dateEmprunt.toISOString(),
        dateRetour: dateRetour.toISOString(),
      });
  
      // Mise à jour locale
      const updatedLivres = livres.map((item) =>
        item.titre === livre.titre ? { ...item, disponibiliteEmprunt: 0 } : item
      );
      setLivres(updatedLivres);
  
      const updatedEmprunts = [...emprunts, { ...livre, dateEmprunt, dateRetour }];
      setEmprunts(updatedEmprunts);
  
      alert("Le livre a été emprunté.");
    } catch (error) {
      console.error("Erreur lors de l'emprunt", error);
    }
  };
  
  
  

    //méthode pour ajouter les livres à la base de données Firebase depuis le fichier ListeLivres.js
    const ajouterLivresAFireBAse = async () => {
      try {
        const livresCollection = collection(db, 'Livres');
        //boucle de parcours de ListeLivres
        try{for (let i = 0; i < ListeLivres.length; i++) {
          await addDoc(livresCollection, ListeLivres[i]);
          console.log(ListeLivres[i]);
        }
      }catch (error) {
        console.error('Erreur lors de l\'ajout des livres à la base de données Firebase', error);
      }
        
        alert('Les livres ont été ajoutés à la base de données Firebase.');
      } catch (error) {
        console.error('Erreur lors de l\'ajout des livres à la base de données Firebase', error);
      }
    };
    
  

    return (
      <>
        <h2>Liste des livres</h2>
        <input
          type="text"
          placeholder="Rechercher un livre"
          value={search} // Lier la valeur à l'état
          onChange={(e) => setSearch(e.target.value)} // Mettre à jour l'état avec l'entrée utilisateur
        />
        <FiltrerLivres livres={livres} setLivres={setLivres} />
        <div className="div-boutons-affichage"></div>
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
              .filter((livre) =>
                livre.titre.toLowerCase().includes(search.toLowerCase()) || // Recherche par titre
                livre.auteur.toLowerCase().includes(search.toLowerCase()) || // Recherche par auteur
                livre.genre.toLowerCase().includes(search.toLowerCase()) // Recherche par genre (optionnel)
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
                  <td>
                    {livre.disponibiliteEmprunt === 1
                      ? "Disponible"
                      : "En cours d'emprunt"}
                  </td>
                  <td className="action-column">
                    <button onClick={() => ajouterAuPanier(livre)}>
                      Ajouter au panier
                    </button>
                    <button onClick={() => emprunter(livre)}>Emprunter</button>
                    <br />
                    <LivreDetail livre={livre} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </>
    );
    
};

export default Livres;