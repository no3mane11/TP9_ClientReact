import React, { useState, useEffect } from 'react';
import compteService from '../api/compteService';

function CompteList() {
  const [comptes, setComptes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    compteService.getAllComptes()
      .then(res => setComptes(res.data))
      .catch(err => {
        console.error('Erreur lors du chargement des comptes :', err);
        setError("Impossible de charger les comptes. Vérifiez la connexion au serveur.");
      });
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString(); // format lisible : JJ/MM/AAAA
  };

  return (
    <div className="container mt-4">
      <h2>Liste des Comptes</h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {comptes.length === 0 ? (
        <p>Aucun compte disponible pour le moment.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Solde (€)</th>
              <th>Date de Création</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {comptes.map(compte => (
              <tr key={compte.id}>
                <td>{compte.id}</td>
                <td>{compte.solde.toFixed(2)}</td>
                <td>{formatDate(compte.dateCreation)}</td>
                <td>{compte.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CompteList;
