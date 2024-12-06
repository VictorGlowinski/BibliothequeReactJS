import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

const Emprunt = () => {
  const [emprunts, setEmprunts] = useState([]);
  const [livres, setLivres] = useState([]);
  const [selectedEmprunt, setSelectedEmprunt] = useState(null);
  const [newDateRetour, setNewDateRetour] = useState('');
  const [error, setError] = useState('');


  useEffect(() => {
    const empruntsLocal = localStorage.getItem('emprunts');
    setEmprunts(empruntsLocal ? JSON.parse(empruntsLocal) : []);
  }, []);

  useEffect(() => {
    const livresLocal = localStorage.getItem('livres');
    setLivres(livresLocal ? JSON.parse(livresLocal) : []);
  }, []);

  if (emprunts.length === 0) {
    return <p>Vous n&apos;avez aucun emprunt en cours
    </p>;
  }

  const updateEmprunts = (newEmprunts) => {
    setEmprunts(newEmprunts);
    localStorage.setItem('emprunts', JSON.stringify(newEmprunts));
  };

  const updateLivres = () => {
    const updatedLivres = livres.map((livre) => {
      // Vérifier si le livre est emprunté
      const isEmprunted = emprunts.some((emprunt) => emprunt.id === livre.id);
      return { ...livre, disponibiliteEmprunt: isEmprunted ? 0 : 1 };
    });
  
    setLivres(updatedLivres);
    localStorage.setItem('livres', JSON.stringify(updatedLivres));
  };
  
  const rendre = (livreId) => {
    // Retirer l'emprunt
    const updatedEmprunts = emprunts.filter((emprunt) => emprunt.id !== livreId);
    updateEmprunts(updatedEmprunts);
  
    // Mettre à jour les livres en fonction des emprunts restants
    updateLivres();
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
                  <button onClick={() => setSelectedEmprunt(emprunt)}>Prolonger</button>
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
