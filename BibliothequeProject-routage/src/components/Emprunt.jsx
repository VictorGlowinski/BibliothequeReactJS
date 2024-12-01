import PropTypes from 'prop-types';
import { useState } from 'react';

const Emprunt = ({ emprunts, rendre, prolonger }) => {
  const [selectedEmprunt, setSelectedEmprunt] = useState(null);
  const [newDateRetour, setNewDateRetour] = useState('');
  const [error, setError] = useState('');

  if (!emprunts || emprunts.length === 0) {
    return <p>La liste d&apos;emprunt est vide.</p>;
  }
    

  const handleProlongerClick = (emprunt) => {
    setSelectedEmprunt(emprunt.id);
    const currentDateRetour = new Date(emprunt.dateRetour);
    currentDateRetour.setDate(currentDateRetour.getDate() + 1); // Prolonger d'un jour par défaut
    setNewDateRetour(currentDateRetour.toISOString().split('T')[0]);
  };

  const handleDateChange = (e) => {
    setNewDateRetour(e.target.value);
  };

  const handleProlongerSubmit = (empruntId) => {
    const selectedDate = new Date(newDateRetour);
    const currentDateRetour = new Date(emprunts.find((emprunt) => emprunt.id === empruntId).dateRetour);
    const today = new Date();

    // Vérifier que la nouvelle date de retour est postérieure à aujourd'hui
    if (selectedDate <= today) {
      setError('La nouvelle date de retour doit être postérieure à aujourd\'hui.');
      return;
    }

    // Vérifier que la prolongation est entre 1 et 7 jours après la date de retour actuelle
    const diffTime = selectedDate - currentDateRetour;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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
            
          </tr>
        </thead>
        <tbody>
          {emprunts.map((emprunt) => (
            <tr key={emprunt.id}>
              <td>{emprunt.titre}</td>
              <td>{emprunt.dateEmprunt}</td>
              <td>{emprunt.dateRetour}</td>
              <td>{parseFloat(emprunt.prixEmprunt).toFixed(2)}</td>
              <td>
                <button onClick={() => rendre(emprunt.id)}>Rendre</button>
              </td>
              <td>
                {selectedEmprunt === emprunt.id ? (
                  <>
                    <input
                      type="date"
                      value={newDateRetour}
                      onChange={handleDateChange}
                      min={new Date().toISOString().split('T')[0]} // Empêcher la sélection de dates antérieures à aujourd'hui
                    />
                    <button onClick={() => handleProlongerSubmit(emprunt.id)}>Confirmer</button>
                    <button onClick={() => setSelectedEmprunt(null)}>Annuler</button>
                  </>
                ) : (
                  <button onClick={() => handleProlongerClick(emprunt)}>Prolonger</button>
                )}
              </td>
            </tr>
          ))}
          <tr>
            <td>Total: {total.toFixed(2)} CHF</td>
            
          </tr>
          <tr>
          <button onClick={() => alert('Paiement effectué avec succès')}>Payer</button>
          </tr>
      </tbody>
      </table>
    </>
  );
};

Emprunt.propTypes = {
  emprunts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      titre: PropTypes.string.isRequired,
      dateEmprunt: PropTypes.string.isRequired,
      dateRetour: PropTypes.string.isRequired,
    })
  ).isRequired,
  rendre: PropTypes.func.isRequired,
  prolonger: PropTypes.func.isRequired,
};

export default Emprunt;