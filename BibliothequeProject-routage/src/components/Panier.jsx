import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const Panier = () => {
  const [panier, setPanier] = useState([]);
  const [livres, setLivres] = useState([]);

  useEffect(() => {
    const panierLocal = localStorage.getItem('panier');
    setPanier(panierLocal ? JSON.parse(panierLocal) : []);
  }, []);

  useEffect(() => {
    const livresLocal = localStorage.getItem('livres');
    setLivres(livresLocal ? JSON.parse(livresLocal) : []);
  }, []);

  const total = panier.reduce((acc, livre) => acc + livre.prix * livre.count, 0);

  const supprimerArticle = (index) => {
    const nouveauPanier = panier.filter((_, i) => i !== index);
    setPanier(nouveauPanier);
    localStorage.setItem('panier', JSON.stringify(nouveauPanier));
  };

  const modifierQuantite = (index, count) => {
    const nouveauPanier = panier.map((livre, i) => 
      i === index ? { ...livre, count } : livre
    );
    setPanier(nouveauPanier);
    localStorage.setItem('panier', JSON.stringify(nouveauPanier));
  };

  const viderPanier = () => {
    setPanier([]);
    localStorage.setItem('panier', JSON.stringify([]));
    alert("Merci pour votre achat!");
    // soustraire le stock des livres achetés
    const nouveauLivres = livres.map(livre => {
      const livrePanier = panier.find(item => item.id === livre.id);
      if (livrePanier) {
        return { ...livre, stock: livre.stock - livrePanier.count };
      }
      return livre;
    });

    setLivres(nouveauLivres);

    localStorage.setItem('livres', JSON.stringify(nouveauLivres));

    
  };

  if (panier.length === 0) {
    return <p>Le panier est vide.</p>;
  }

  return (
    <div>
      <table>
      <thead>
          <tr>
            <th>Titre</th>
            <th>Auteur</th>
            <th>Genre</th>
            <th>Maison d&apos;édition</th>
            <th>Date de parution</th>
            <th>Prix d&apos;achat</th>
            
            
            <th>Disponibilité d&apos;emprunt</th>
          </tr>
        </thead>
        <tbody>
          {panier.map((livre, index) => (
            <tr key={index}>
              <td>{livre.titre}</td>
              <td>{livre.auteur}</td>
              <td>{livre.genre}</td>
              <td>{livre.maisonEdition}</td>
              <td>{livre.datePerution}</td>
              <td>{parseFloat(livre.prix).toFixed(2)} CHF</td>
              
              
              <td>{livre.disponibiliteEmprunt === 1 ? "Disponible" : "En cours d'emprunt"}</td>
              <td>
                <button onClick={() => supprimerArticle(index)}>Supprimer</button>
                <select 
                  value={livre.count} 
                  onChange={(e) => modifierQuantite(index, parseInt(e.target.value))}
                >
                  {/* Options de 1 à 10, par exemple */}
                  {[...Array(10)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>

              </td>
              <br />
              
            </tr>
            
          ))}
          <tr>
            <td>Total: {total.toFixed(2)} CHF</td>
            <td>
              <button onClick={() => viderPanier()}>Payer</button>
            </td>
          </tr>
        </tbody>
      </table>
    
      
    </div>
  );
};

Panier.propTypes = {
  panier: PropTypes.arrayOf(PropTypes.shape({
    titre: PropTypes.string.isRequired,
    prix: PropTypes.number.isRequired,
    count: PropTypes.number.isRequired,
  })),
};


export default Panier;