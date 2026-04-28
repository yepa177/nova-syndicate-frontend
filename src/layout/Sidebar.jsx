import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white h-[calc(100vh-73px)] p-6 flex-shrink-0 border-r border-white/10">
      <nav className="space-y-2">
        <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 rounded-2xl transition-colors">
          📊 Dashboard
        </Link>
        <Link to="/tracking" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 rounded-2xl transition-colors">
          📦 Suivi Colis
        </Link>
        <Link to="/documents" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 rounded-2xl transition-colors">
          📁 Documents
        </Link>
        <Link to="/users" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 rounded-2xl transition-colors">
          👥 Gestion Utilisateurs
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;