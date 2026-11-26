import { Link } from 'react-router-dom';
import { useKeycloak } from '@react-keycloak/web';

const Header = () => {
  const { keycloak, initialized } = useKeycloak();

  const handleLogout = () => {
    keycloak.logout({ redirectUri: window.location.origin });
  };

  return (
    <header style={{ borderBottom: '1px solid var(--border)', padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>Nova Syndicate</h1>
        {initialized && keycloak.authenticated && (
          <button
            onClick={handleLogout}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Déconnexion
          </button>
        )}
      </div>
      <nav style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '1rem' }}>
        <Link to="/" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Accueil</Link>
        <Link to="/dashboard" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/tracking" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Suivi Colis</Link>
        <Link to="/admin-Lyon" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Admin Lyon</Link>
        <Link to="/as" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>AS</Link>
      </nav>
    </header>
  );
};

export default Header;