import { ThumbsUp, ThumbsDown, FileText, AlertTriangle, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function ResultCard({ feature }) {
  // État local pour le feedback (simulation pour l'instant)
  const [feedback, setFeedback] = useState(null); // 'up' ou 'down'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all group">
      
      {/* En-tête : Titre + Score */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
          <a href="#" className="flex items-center gap-2">
            {feature.titre || "Document sans titre"}
            <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </h3>
        
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
          feature.qualite_heuristique > 0.7 
            ? 'bg-green-50 text-green-700 border-green-200' 
            : 'bg-yellow-50 text-yellow-700 border-yellow-200'
        }`}>
          {(feature.qualite_heuristique * 100).toFixed(0)}% Pertinence
        </span>
      </div>
      
      {/* Corps : Texte (Extrait) */}
      <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
        {feature.texte_nettoye}
      </p>

      {/* --- ZONE EXTENSIBLE (PRÊTE POUR LES BONUS) --- */}
      
      {/* 1. Espace Résumé (KeyBERT) - Simulé pour l'instant */}
      {/* <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-800 mb-4">
           <strong>Résumé IA :</strong> Ceci est un espace réservé pour le résumé automatique...
      </div> */}

      {/* 2. Badge Plagiat (Simulé) */}
      {/* <div className="flex items-center gap-2 text-orange-600 text-xs font-bold mb-3">
          <AlertTriangle size={14} /> Suspicion de doublon (89%)
      </div> */}

      {/* --- FIN ZONE BONUS --- */}

      {/* Pied de carte : Tags + Feedback Loop */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
        
        {/* Tags */}
        <div className="flex gap-2 text-xs">
           {feature.tags && feature.tags.map((tag, i) => (
             <span key={i} className="bg-gray-100 px-2 py-1 rounded text-gray-500 font-medium">#{tag}</span>
           ))}
           <span className="font-mono text-gray-400">ID: {feature.id.substring(0, 8)}...</span>
        </div>

        {/* FEEDBACK LOOP (S4) */}
        <div className="flex gap-2">
            <button 
                onClick={() => setFeedback('up')}
                className={`p-1.5 rounded-full transition-colors ${feedback === 'up' ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100 text-gray-400'}`}
                title="Ce résultat est pertinent"
            >
                <ThumbsUp size={18} />
            </button>
            <button 
                onClick={() => setFeedback('down')}
                className={`p-1.5 rounded-full transition-colors ${feedback === 'down' ? 'bg-red-100 text-red-600' : 'hover:bg-gray-100 text-gray-400'}`}
                title="Ce résultat n'est pas pertinent"
            >
                <ThumbsDown size={18} />
            </button>
        </div>
      </div>
    </div>
  );
}