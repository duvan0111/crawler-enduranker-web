export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tableau de Bord & Métriques (S4)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Carte Statistique 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Recherches Totales</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">1,245</p>
          <span className="text-green-500 text-xs font-bold">+12% cette semaine</span>
        </div>

        {/* Carte Statistique 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Feedback Positif</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">85%</p>
          <span className="text-gray-400 text-xs">Basé sur les clics utilisateurs</span>
        </div>

        {/* Carte Statistique 3 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Documents Indexés</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">350</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-64 flex items-center justify-center text-gray-400">
        [Zone réservée pour le graphique d'évolution des requêtes]
      </div>
    </div>
  );
}