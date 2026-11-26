import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header style={{ borderBottom: '1px solid var(--border)', padding: '1rem' }}>
      <h1 style={{ margin: 0, fontSize: '28px' }}>Nova Syndicate</h1>
      <nav style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '1rem' }}>
        <Link to="/" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Accueil</Link>
        <Link to="/dashboard" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/tracking" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Suivi Colis</Link>
        <Link to="/admin-lyon" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Admin Lyon</Link>
        <Link to="/as" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>AS</Link>
      </nav>
    </header>
  )
}

export default Header
