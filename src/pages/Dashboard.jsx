import { useKeycloak } from '@react-keycloak/web';
import { useEffect, useState } from 'react';
import { apiFetch } from '../api/client';


function Dashboard() {
  const { keycloak, initialized } = useKeycloak();
  const API_URL = import.meta.env.VITE_API_URL;
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('collaborateurs');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (!initialized || !keycloak.authenticated) {
      setLoading(false);
      return;
    }

    const API_URL = import.meta.env.VITE_API_URL;

const fetchData = async () => {
  setLoading(true);
  setError(null);
  setPage(1);
  try {
    let path = '';
if (view === 'collaborateurs') path = '/collaborateurs';
else if (view === 'clients') path = '/clients';
else if (view === 'commandes') path = '/commandes';
else if (view === 'produits_medicaux') path = '/produits_medicaux';
else if (view === 'produits_aerospatiaux') path = '/produits_aerospatiaux';
else if (view === 'factures') path = '/factures';

const response = await apiFetch(path);

    if (!response.ok) throw new Error(`Erreur ${response.status}`);
    const result = await response.json();
    setData(result);
    setFilteredData(result);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

    fetchData();
  }, [initialized, keycloak, view]);

  // Recherche
  useEffect(() => {
    if (!search) {
      setFilteredData(data);
      return;
    }
    const lower = search.toLowerCase();
    const filtered = data.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(lower)
      )
    );
    setFilteredData(filtered);
    setPage(1);
  }, [search, data]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleLogout = () => {
    void keycloak.logout({ redirectUri: window.location.origin });
  };

  if (!initialized || loading) return <div className="p-6">Chargement...</div>;
  if (!keycloak.authenticated) return <div className="p-6">Vous devez être connecté.</div>;
  if (error) return <div className="p-6 text-red-600">Erreur : {error}</div>;

  const renderHeaders = () => {
    if (view === 'collaborateurs') {
      return (
        <>
          <th className="py-2 px-4 border">ID</th>
          <th className="py-2 px-4 border">Nom</th>
          <th className="py-2 px-4 border">Prénom</th>
          <th className="py-2 px-4 border">Email</th>
          <th className="py-2 px-4 border">Poste</th>
          <th className="py-2 px-4 border">Site</th>
        </>
      );
    }
    if (view === 'clients') {
      return (
        <>
          <th className="py-2 px-4 border">ID</th>
          <th className="py-2 px-4 border">Entreprise</th>
          <th className="py-2 px-4 border">Secteur</th>
          <th className="py-2 px-4 border">Contact</th>
          <th className="py-2 px-4 border">Email</th>
          <th className="py-2 px-4 border">Téléphone</th>
        </>
      );
    }
    if (view === 'produits_medicaux' || view === 'produits_aerospatiaux') {
      return (
        <>
          <th className="py-2 px-4 border">ID</th>
          <th className="py-2 px-4 border">Nom</th>
          <th className="py-2 px-4 border">Description</th>
          <th className="py-2 px-4 border">Prix unitaire</th>
          <th className="py-2 px-4 border">Stock</th>
        </>
      );

   }
   if (view === 'factures') {
  return (
    <>
      <th className="py-2 px-4 border">ID</th>
      <th className="py-2 px-4 border">Commande</th>
      <th className="py-2 px-4 border">Montant</th>
      <th className="py-2 px-4 border">Statut</th>
      <th className="py-2 px-4 border">Date émission</th>
      <th className="py-2 px-4 border">Date paiement</th>
    </>
  );
}
    return (
      <>
        <th className="py-2 px-4 border">ID</th>
        <th className="py-2 px-4 border">Client</th>
        <th className="py-2 px-4 border">Date</th>
        <th className="py-2 px-4 border">Montant</th>
        <th className="py-2 px-4 border">Statut</th>
      </>
    );
  };

  const renderRow = (item) => {
  if (view === 'collaborateurs') {
    return (
      <>
        <td className="py-2 px-4 border">{item.id_collaborateur}</td>
        <td className="py-2 px-4 border">{item.nom}</td>
        <td className="py-2 px-4 border">{item.prenom}</td>
        <td className="py-2 px-4 border">{item.email}</td>
        <td className="py-2 px-4 border">{item.poste}</td>
        <td className="py-2 px-4 border">{item.site}</td>
      </>
    );
  }
  if (view === 'clients') {
    return (
      <>
        <td className="py-2 px-4 border">{item.id_client}</td>
        <td className="py-2 px-4 border">{item.nom_entreprise}</td>
        <td className="py-2 px-4 border">{item.secteur}</td>
        <td className="py-2 px-4 border">{item.contact_prenom} {item.contact_nom}</td>
        <td className="py-2 px-4 border">{item.email_contact}</td>
        <td className="py-2 px-4 border">{item.telephone}</td>
      </>
    );
  }
  if (view === 'produits_medicaux' || view === 'produits_aerospatiaux') {
    return (
      <>
        <td className="py-2 px-4 border">{item.id_produit}</td>
        <td className="py-2 px-4 border">{item.nom_produit}</td>
        <td className="py-2 px-4 border">{item.description}</td>
        <td className="py-2 px-4 border">{item.prix_unitaire}</td>
        <td className="py-2 px-4 border">{item.stock}</td>
      </>
    );
  }
  if (view === 'factures') {
    return (
      <>
        <td className="py-2 px-4 border">{item.id_facture}</td>
        <td className="py-2 px-4 border">{item.id_commande}</td>
        <td className="py-2 px-4 border">{item.montant}</td>
        <td className="py-2 px-4 border">{item.statut}</td>
        <td className="py-2 px-4 border">{item.date_emission}</td>
        <td className="py-2 px-4 border">{item.date_paiement}</td>
      </>
    );
  }
  // Par défaut : commandes
  return (
    <>
      <td className="py-2 px-4 border">{item.id_commande}</td>
      <td className="py-2 px-4 border">{item.id_client}</td>
      <td className="py-2 px-4 border">{item.date_commande}</td>
      <td className="py-2 px-4 border">{item.montant_total}</td>
      <td className="py-2 px-4 border">{item.statut}</td>
    </>
  );
};

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard - Staging - develop</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Déconnexion
        </button>
      </div>

      <p className="mb-4">
        Connecté en tant que : <strong>{keycloak.tokenParsed?.preferred_username}</strong>
      </p>

      {/* Sélecteur */}
      <div className="mb-4 space-x-2 flex flex-wrap gap-2">
  {[
    'collaborateurs',
    'clients',
    'commandes',
    'produits_medicaux',
    'produits_aerospatiaux',
    'factures'
  ].map((v) => (
    <button
      key={v}
      onClick={() => setView(v)}
      className={`px-4 py-2 rounded capitalize ${
        view === v ? 'bg-blue-600 text-white' : 'bg-gray-200'
      }`}
    >
      {v.replace(/_/g, ' ')}
    </button>
  ))}
</div>

      {/* Recherche */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 px-4 py-2 border rounded w-full max-w-md"
      />

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-100">{renderHeaders()}</tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id_collaborateur || item.id_client || item.id_commande}>
                {renderRow(item)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center space-x-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Précédent
        </button>
        <span>Page {page} / {totalPages || 1}</span>
        <button
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Suivant
        </button>
      </div>
    </div>
  );
}

export default Dashboard;