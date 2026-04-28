const Accueil = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Bienvenue sur Nova Syndicate</h1>
      <p className="text-xl text-gray-600">
        Plateforme logistique sécurisée – Suivi temps réel des composants critiques (médical, aérospatial, défense)
      </p>
      <div className="mt-12 grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm">📦 142 colis en transit</div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">🚚 28 livraisons aujourd’hui</div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">✅ 99.8% taux de livraison à l’heure</div>
      </div>
    </div>
  );
};

export default Accueil;
