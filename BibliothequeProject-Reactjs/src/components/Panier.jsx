import React, { useState, useEffect } from "react";
import { app } from "../utils/firebase";
import { useAuth } from "../connexion/AuthContext";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  where
} from "firebase/firestore";

const Panier = () => {
  const db = getFirestore(app);
  const { user } = useAuth(); // Récupérer l'utilisateur via useAuth
  console.log("Voici l'utilisateur : " + user)
  // États
  const [panier, setPanier] = useState([]);
  const [livres, setLivres] = useState([]);
  

  // Charger le panier depuis Firebase au premier rendu
  useEffect(() => {
    const fetchPanier = async () => {
      try {
        if (!user || !user.uid) {
          console.error("user non défini ou uid non trouvé");
          return;
        }
        console.log("Voici l'utilisateur : " + user)
        const panierRef = collection(db, "Panier");
        const q = query(panierRef, where("userId", "==", user.uid)); // Filtrage du panier par user.uid
        const querySnapshot = await getDocs(q);
        const fetchedPanier = querySnapshot.docs.map((doc) => ({
          idFirebase: doc.id,
          ...doc.data(),
        }));
        setPanier(fetchedPanier);
      } catch (error) {
        console.error("Erreur lors de la récupération du panier :", error);
      }
    };

    if (user && user.uid) { // Assurer que user et user.uid sont définis
      fetchPanier();
    }
  }, [db, user]);

  // Charger les livres depuis Firebase (utile pour gérer le stock)
  useEffect(() => {
    const fetchLivres = async () => {
      try {
        if (!user || !user.uid) {
          console.error("user non défini ou uid non trouvé");
          return;
        }

        const livresRef = collection(db, "Livres");
        const q = query(livresRef, where("userId", "==", user.uid)); // Filtrage des livres par user.uid
        const querySnapshot = await getDocs(q);

        const fetchedLivres = querySnapshot.docs.map((doc) => ({
          idFirebase: doc.id,
          ...doc.data(),
        }));

        setLivres(fetchedLivres);
      } catch (error) {
        console.error("Erreur lors de la récupération des livres :", error);
      }
    };

    if (user && user.uid) { // Vérifier que user et user.uid sont définis
      fetchLivres();
    }
  }, [db, user]);

  // Calculer le total
  const total = panier.reduce((acc, livre) => acc + livre.prix * livre.count, 0);

  // Supprimer un article du panier
  const supprimerArticle = async (idFirebase) => {
    try {
      const docRef = doc(db, "Panier", idFirebase);
      await deleteDoc(docRef);
      setPanier((prev) => prev.filter((livre) => livre.idFirebase !== idFirebase));
      alert("L'article a été supprimé du panier.");
    } catch (error) {
      console.error("Erreur lors de la suppression de l'article :", error);
    }
  };

  // Vider le panier et enregistrer les achats dans PanierHistorique
  const validerPanier = async () => {
    try {
      // Ajouter chaque article du panier à PanierHistorique
      const historiqueRef = collection(db, "HistoriqueAchat");
      const dateAchat = new Date().toISOString();
      for (const livre of panier) {
        await addDoc(historiqueRef, { ...livre, dateAchat });
      }

      const panierRef = collection(db, "Panier");
      const querySnapshot = await getDocs(panierRef);
      for (const docSnap of querySnapshot.docs) {
        await deleteDoc(docSnap.ref);
      }

      // Réduire le stock des livres achetés
      for (const livre of panier) {
        // Trouver le livre correspondant dans la collection Firestore par le titre
        const livreDansStock = livres.find(
          (l) => l.titre && livre.titre && l.titre.toLowerCase().trim() === livre.titre.toLowerCase().trim()
        );
        if (livreDansStock) {
          // Référence au document Firestore
          const livreRef = doc(db, "Livres", livreDansStock.idFirebase);
          // Calcul du stock restant
          const stockRestant = livreDansStock.stock - livre.count;
          if (stockRestant >= 0) {
            // Mise à jour du stock dans Firestore
            await updateDoc(livreRef, { stock: stockRestant });
          } else {
            console.warn(`Stock insuffisant pour le livre ${livreDansStock.titre}`);
          }
        } else {
          console.error(`Le livre avec le titre "${livre.titre}" n'a pas été trouvé dans la collection 'Livres'`);
        }
      }

      // Vider le panier
      setPanier([]);
      alert("Merci pour votre achat !");
    } catch (error) {
      console.error("Erreur lors de la validation du panier :", error);
    }
  };

  return (
    <div>
      <h2>Panier</h2>
      {panier.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Titre</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {panier.map((livre) => (
              <tr key={livre.idFirebase}>
                <td>{livre.titre}</td>
                <td>{livre.prix} CHF</td>
                <td>{livre.count}</td>
                <td>{(livre.prix * livre.count).toFixed(2)} CHF</td>
                <td>
                  <button onClick={() => supprimerArticle(livre.idFirebase)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h3>Total : {total.toFixed(2)} CHF</h3>
      {panier.length > 0 && (
        <button onClick={validerPanier}>Valider le panier</button>
      )}
    </div>
  );
};

export default Panier;
