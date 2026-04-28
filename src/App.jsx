import { Routes, Route } from 'react-router-dom'  // ← Plus de BrowserRouter ici !
import { Header, Footer } from './layout'
import Home from './pages/Home/Home'
import Dashboard from './pages/Dashboard/Dashboard'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'

function App() {
  return (
    <>
      <Header />
      <main style={{ flex: 1, padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
