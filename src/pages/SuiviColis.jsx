import { useKeycloak } from '@react-keycloak/web';
import { useState } from 'react';

function SuiviColis() {
  const { keycloak, initialized } = useKeycloak();
  const API_URL = import.meta.env.VITE_API_URL;
  const [numero, setNumero] = useState('');
  const [resultats, setResultats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!numero.trim()) return;

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      // On récupère toutes les commandes et on filtre (on pourra améliorer plus tard avec un endpoint dédié)
      const response = await fetch(`${API_URL}/commandes`, {
        headers: {
          Authorization: `Bearer ${keycloak.token}`,
        },
      });

      if (!response.ok) throw new Error(`Erreur ${response.status}`);

      const data = await response.json();
      const filtered = data.filter(cmd =>
        String(cmd.id_commande).includes(numero) ||
        String(cmd.id_client).includes(numero)
      );
      setResultats(filtered);
    } catch (err) {
      setError(err.message);
      setResultats([]);
    } finally {
      setLoading(false);
    }
  };

  if (!initialized) return <div className="p-6">Chargement...</div>;
  if (!keycloak.authenticated) return <div className="p-6">Vous devez être connecté.</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Suivi Colis</h1>

      {/* Formulaire de recherche */}
      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Numéro de commande ou client..."
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          className="px-4 py-2 border rounded flex-1 max-w-md"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Rechercher
        </button>
      </form>

      {loading && <p>Recherche en cours...</p>}
      {error && <p className="text-red-600">Erreur : {error}</p>}

      {searched && !loading && (
        <div>
          <p className="mb-4">{resultats.length} résultat(s) trouvé(s)</p>

          {resultats.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="py-2 px-4 border">ID Commande</th>
                    <th className="py-2 px-4 border">ID Client</th>
                    <th className="py-2 px-4 border">Date</th>
                    <th className="py-2 px-4 border">Montant</th>
                    <th className="py-2 px-4 border">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {resultats.map((cmd) => (
                    <tr key={cmd.id_commande}>
                      <td className="py-2 px-4 border">{cmd.id_commande}</td>
                      <td className="py-2 px-4 border">{cmd.id_client}</td>
                      <td className="py-2 px-4 border">{cmd.date_commande}</td>
                      <td className="py-2 px-4 border">{cmd.montant_total}</td>
                      <td className="py-2 px-4 border">{cmd.statut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SuiviColis;