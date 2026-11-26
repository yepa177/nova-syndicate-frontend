import { useKeycloak } from '@react-keycloak/web';

function GestionUtilisateurs() {
  const { keycloak, initialized } = useKeycloak();

  if (!initialized) return <div className="p-6">Chargement...</div>;
  if (!keycloak.authenticated) return <div className="p-6">Vous devez être connecté.</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion Utilisateurs</h1>
      <p className="mb-4">
        Connecté en tant que : <strong>{keycloak.tokenParsed?.preferred_username}</strong>
      </p>
      <p>Page de gestion des utilisateurs (à développer).</p>
      {/* Plus tard : liste des utilisateurs, rôles, etc. */}
    </div>
  );
}

export default GestionUtilisateurs;