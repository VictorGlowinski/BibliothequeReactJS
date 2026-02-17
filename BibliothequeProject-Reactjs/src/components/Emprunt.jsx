import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { app } from "../utils/firebase";
import { getFirestore, collection, getDocs } from "firebase/firestore";


const Emprunt = () => {
  const [emprunts, setEmprunts] = useState([]);
  const [livres, setLivres] = useState([]);
  const [selectedEmprunt, setSelectedEmprunt] = useState(null);
  const [newDateRetour, setNewDateRetour] = useState('');
  const [error, setError] = useState('');

  const db = getFirestore(app);

  /*
  Le code suivant ne fonctionne qu'en LocalHost
  Il fournit malgré tout l'affichage des emprunts mais ne permet par la modification des dates de retour
  */
  useEffect(() => {
      const fetchPanier = async () => {
        try {
          const empruntRef = collection(db, "Emprunts");
          const querySnapshot = await getDocs(empruntRef);
          const fetchedEmprunt = querySnapshot.docs.map((doc) => ({
            idFirebase: doc.id,
            ...doc.data(),
          }));
          setEmprunts(fetchedEmprunt);
        } catch (error) {
          console.error("Erreur lors de la récupération du panier :", error);
        }
      };
  
      fetchPanier();
    }, [db]);
  
    // Charger les livres depuis Firebase (utile pour gérer le stock)
    useEffect(() => {
      const fetchLivres = async () => {
        try {
          const livresRef = collection(db, "Livres");
          const querySnapshot = await getDocs(livresRef);
          const fetchedLivres = querySnapshot.docs.map((doc) => ({
            idFirebase: doc.id,
            ...doc.data(),
          }));
          setLivres(fetchedLivres);
        } catch (error) {
          console.error("Erreur lors de la récupération des livres :", error);
        }
      };
  
      fetchLivres();
    }, [db]);
  

  if (emprunts.length === 0) {
    return <p>Vous n&apos;avez aucun emprunt en cours
    </p>;
  }

  const updateEmprunts = (newEmprunts) => {
    setEmprunts(newEmprunts);
    localStorage.setItem('emprunts', JSON.stringify(newEmprunts));
  };

  const updateLivres = (livreId) => {
    const updatedLivres = livres.map((item) =>
      item.id === livreId ? { ...item, disponibiliteEmprunt: 1 } : item
    );
  
    setLivres(updatedLivres);
    localStorage.setItem('livres', JSON.stringify(updatedLivres));
  };
  
  
  const rendre = (livreId) => {
    // Retirer l'emprunt
    const updatedEmprunts = emprunts.filter((emprunt) => emprunt.id !== livreId);
    updateEmprunts(updatedEmprunts);
  
    // Mettre à jour les livres en fonction du livre retourné
    updateLivres(livreId);
  };
  
  
  const prolonger = (livreId, newDateRetour) => {
    // Mettre à jour la date de retour pour le livre emprunté
    const updatedEmprunts = emprunts.map((emprunt) =>
      emprunt.id === livreId ? { ...emprunt, dateRetour: newDateRetour } : emprunt
    );
  
    updateEmprunts(updatedEmprunts);
  };
  

  const handleProlongerSubmit = (empruntId) => {
    const selectedDate = new Date(newDateRetour);
    const currentDateRetour = new Date(emprunts.find((e) => e.id === empruntId).dateRetour);
    const today = new Date();

    if (selectedDate <= today) {
      setError('La nouvelle date de retour doit être postérieure à aujourd\'hui.');
      return;
    }

    const diffDays = Math.ceil((selectedDate - currentDateRetour) / (1000 * 60 * 60 * 24));
    if (diffDays < 1 || diffDays > 7) {
      setError('La prolongation doit être entre 1 et 7 jours après la date de retour actuelle.');
      return;
    }

    prolonger(empruntId, newDateRetour);
    setSelectedEmprunt(null);
    setError('');
  };

  const total = emprunts.reduce((acc, emprunt) => acc + parseFloat(emprunt.prixEmprunt), 0);

  return (
    <>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Titre</th>
            <th>Date d&apos;emprunt</th>
            <th>Date de retour</th>
            <th>Prix d&apos;emprunt</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {emprunts.map((emprunt) => (
            <tr key={emprunt.id}>
              <td>{emprunt.titre}</td>
              <td>{emprunt.dateEmprunt}</td>
              <td>{emprunt.dateRetour}</td>
              <td>{parseFloat(emprunt.prixEmprunt).toFixed(2)} CHF</td>
              <td>
                <button onClick={() => rendre(emprunt.id)}>Rendre</button>
                {selectedEmprunt === emprunt.id ? (
                  <>
                    <input
                      type="date"
                      value={newDateRetour}
                      onChange={(e) => setNewDateRetour(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    <button onClick={() => handleProlongerSubmit(emprunt.id)}>Confirmer</button>
                    <button onClick={() => setSelectedEmprunt(null)}>Annuler</button>
                  </>
                ) : (
                  <button onClick={() => setSelectedEmprunt(emprunt.id)}>Prolonger</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3">Total:</td>
            <td>{total.toFixed(2)} CHF</td>
            <td>
              <button onClick={() => alert('Paiement effectué avec succès')}>Payer</button>
            </td>
          </tr>
        </tfoot>
      </table>
    </>
  );
};

export default Emprunt;
