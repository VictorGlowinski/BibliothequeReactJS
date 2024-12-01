import { useState } from "react";
import PropTypes from "prop-types";
import "../stylesCSS/detailLivre.css"

const LivreDetail = ({ livre }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Ouvrir la fenêtre modale
  const afficherDetailLivre = () => {
    setIsModalOpen(true);
  };

  // Fermer la fenêtre modale
  const fermerModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Bouton pour afficher les détails */}
      <button onClick={afficherDetailLivre}>Détails</button>

      {/* Fenêtre modale */}
      {isModalOpen && (
        <div className="modalOverlay" aria-hidden={!isModalOpen}>
          <div className="modalContent">
            <h2>Détails du Livre</h2>
            <table>
              <tbody>
                <tr>
                  <th>Titre</th>
                  <td>{livre.titre || "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Auteur</th>
                  <td>{livre.auteur || "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Genre</th>
                  <td>{livre.genre || "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Maison d&apos;Édition</th>
                  <td>{livre.maisonEdition || "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Date de Parution</th>
                  <td>{livre.datePerution || "Non spécifiée"}</td>
                </tr>
                <tr>
                  <th>Prix</th>
                  <td>{livre.prix ? `${livre.prix} CHF` : "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Stock</th>
                  <td>{livre.stock || "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Prix d&apos;Emprunt</th>
                  <td>{livre.prixEmprunt ? `${livre.prixEmprunt} CHF` : "Non spécifié"}</td>
                </tr>
                <tr>
                  <th>Disponibilité Emprunt</th>
                  <td>{livre.disponibiliteEmprunt === 1 ? "Disponible" : livre.disponibiliteEmprunt === 0 ? "En cours d'emprunt" : "Non spécifiée"}</td>
                </tr>
                <tr>
                  <th>Description</th>
                  <td>{livre.description || "Non spécifiée"}</td>
                </tr>
              </tbody>
            </table>

            {/* Bouton pour fermer la fenêtre */}
            <button onClick={fermerModal}>Fermer</button>
          </div>
        </div>
      )}
    </>
  );
};

LivreDetail.propTypes = {
  livre: PropTypes.shape({
    titre: PropTypes.string,
    auteur: PropTypes.string,
    genre: PropTypes.string,
    maisonEdition: PropTypes.string,
    datePerution: PropTypes.string,
    prix: PropTypes.number,
    stock: PropTypes.number,
    prixEmprunt: PropTypes.number,
    disponibiliteEmprunt: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
};

export default LivreDetail;
