import { Search, BarChart2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation(); // Pour savoir sur quelle page on est

  const isActive = (path) => location.pathname === path ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-blue-600";

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-600 mr-8">Moteur IA 🧠</span>
            
            <div className="flex space-x-4">
              <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${isActive('/')}`}>
                <Search size={18} /> Recherche
              </Link>
              <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${isActive('/dashboard')}`}>
                <BarChart2 size={18} /> Dashboard Métriques
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}