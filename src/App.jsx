import { Routes, Route } from 'react-router-dom';
import Header from './layout/Header';
import Footer from './layout/Footer';
import Sidebar from './layout/Sidebar';
import Accueil from './pages/Accueil';
import Dashboard from './pages/Dashboard';
import SuiviColis from './pages/SuiviColis';
import GestionUtilisateurs from './pages/GestionUtilisateurs';
import Documents from './pages/Documents';
import AdminLyon from './pages/AdminLyon';
import AS from './pages/AS';

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 overflow-auto bg-gray-50">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/suivi-colis" element={<SuiviColis />} />
            <Route path="/tracking" element={<SuiviColis />} />
            <Route path="/users" element={<GestionUtilisateurs />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/admin-lyon" element={<AdminLyon />} />
            <Route path="/as" element={<AS />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;