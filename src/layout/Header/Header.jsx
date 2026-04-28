const Header = () => {
  return (
    <header style={{ borderBottom: '1px solid var(--border)' }}>
      <div style={{ padding: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>Nova Syndicate</h1>
      </div>
      <nav style={{ display: 'flex', gap: '2rem', justifyContent: 'center', paddingBottom: '1rem' }}>
        <a href="/" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Accueil</a>
        <a href="/about" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>À propos</a>
        <a href="/contact" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Contact</a>
        <a href="/dashboard" style={{ color: 'var(--text-h)', textDecoration: 'none' }}>Dashboard</a>
      </nav>
    </header>
  )
}

export default Header
