const Dashboard = () => {
  const colis = [
    { id: 'NS-7842', destination: 'Lyon → Marseille', statut: 'En transit', heure: '14:32' },
    { id: 'NS-7841', destination: 'Marseille → Paris', statut: 'Livré', heure: '11:15' },
    { id: 'NS-7840', destination: 'Lyon → Défense', statut: 'En attente', heure: '09:45' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tableau de bord – Suivi Colis</h1>
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left">ID Colis</th>
              <th className="px-6 py-4 text-left">Trajet</th>
              <th className="px-6 py-4 text-left">Statut</th>
              <th className="px-6 py-4 text-left">Dernière mise à jour</th>
            </tr>
          </thead>
          <tbody>
            {colis.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="px-6 py-4 font-mono">{c.id}</td>
                <td className="px-6 py-4">{c.destination}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${c.statut === 'Livré' ? 'bg-green-100 text-green-700' : c.statut === 'En transit' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {c.statut}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{c.heure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
