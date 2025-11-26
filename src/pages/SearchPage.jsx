import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import ResultCard from '../components/ResultCard';

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResults([]);
    setHasSearched(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query_text: query }),
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
      
      {/* 1. BARRE LATÉRALE (FILTRES) */}
      <aside className="w-64 hidden md:block">
        <div className="sticky top-24">
          <h2 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <Filter size={18}/> Filtres
          </h2>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Date de publication</label>
              <select className="w-full mt-1 p-2 border rounded-md text-sm bg-gray-50">
                <option>Toute période</option>
                <option>Dernières 24h</option>
                <option>Cette semaine</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-600">Score Minimum</label>
              <input type="range" className="w-full mt-2" />
              <div className="flex justify-between text-xs text-gray-400">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. ZONE PRINCIPALE */}
      <main className="flex-1">
        {/* Barre de recherche */}
        <div className="relative mb-8">
          <input 
            type="text" 
            className="w-full p-4 pl-12 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg transition-all"
            placeholder="Posez votre question..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Search className="absolute left-4 top-4.5 text-gray-400" size={24} />
          <button 
             onClick={handleSearch}
             className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {loading ? "..." : "Rechercher"}
          </button>
        </div>

        {/* Résultats */}
        <div className="space-y-4">
          {hasSearched && !loading && results.length === 0 && (
            <p className="text-center text-gray-500 py-10">Aucun résultat trouvé.</p>
          )}

          {results.map((feature) => (
            <ResultCard key={feature.id} feature={feature} />
          ))}
        </div>
      </main>
    </div>
  );
}