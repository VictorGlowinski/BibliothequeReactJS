import { useState } from "react";
import PropTypes from "prop-types";

const FiltrerLivres = ({ livres, setLivres }) => {
  const [critere, setCritere] = useState(""); // Critère de tri (titre, auteur, etc.)
  const [ordre, setOrdre] = useState("asc"); // Ordre de tri (ascendant ou descendant)

  const trierLivres = () => {
    if (!critere) return; // Ne rien faire si aucun critère n'est sélectionné
  
    const livresTries = [...livres].sort((a, b) => {
      // Vérifier si la valeur est numérique
      const valeurA = a[critere];
      const valeurB = b[critere];
  
      if (typeof valeurA === "number" && typeof valeurB === "number") {
        // Comparaison numérique
        return ordre === "asc" ? valeurA - valeurB : valeurB - valeurA;
      } else {
        // Comparaison en tant que chaînes de caractères
        return ordre === "asc"
          ? valeurA.toString().localeCompare(valeurB.toString())
          : valeurB.toString().localeCompare(valeurA.toString());
      }
    });
  
    setLivres(livresTries);
  };
  

  return (
    <div className="div-tri">
      <label htmlFor="critere">Trier par : </label>
      <select
        id="critere"
        value={critere}
        onChange={(e) => setCritere(e.target.value)}
        className="select-tri"
      >
        <option value="">-- Sélectionner un critère --</option>
        <option value="titre">Titre</option>
        <option value="auteur">Auteur</option>
        <option value="genre">Genre</option>
        <option value="maisonEdition">Maison d&apos;édition</option>
        <option value="datePerution">Date de parution</option>
        <option value="prix">Prix d&apos;achat</option>
        <option value="stock">Stock</option>
        <option value="disponibiliteEmprunt">Disponibilite d&apos;emprunt</option>
      </select>
      <br />
      <label htmlFor="ordre">Ordre : </label>
      <select
        id="ordre"
        value={ordre}
        onChange={(e) => setOrdre(e.target.value)}
        className="select-tri"
      >
        <option value="asc">Ascendant</option>
        <option value="desc">Descendant</option>
      </select>
      <br />
      <button onClick={trierLivres} className="bouton-appliquer-flitre">Appliquer</button>
    </div>
  );
};
FiltrerLivres.propTypes = {
  livres: PropTypes.array.isRequired,
  setLivres: PropTypes.func.isRequired,
};
FiltrerLivres.defaultProps = {
  livres: [],
};

export default FiltrerLivres;

