import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header, Footer } from './layout'
import { Home, About, Contact, Dashboard } from './pages'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
