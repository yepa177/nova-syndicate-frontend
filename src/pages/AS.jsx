import { useKeycloak } from '@react-keycloak/web';

function AS() {
  const { keycloak, initialized } = useKeycloak();

  if (!initialized) return <div className="p-6">Chargement...</div>;
  if (!keycloak.authenticated) return <div className="p-6">Vous devez être connecté.</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">AS</h1>
      <p>Page AS (à développer).</p>
    </div>
  );
}

export default AS;