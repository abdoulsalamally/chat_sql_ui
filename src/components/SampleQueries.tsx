
import { Sparkles } from 'lucide-react';

interface SampleQueriesProps {
  onQueryClick: (query: string) => void;
}

const sampleQueries = [
  { emoji: '🔥', query: "Donne moi le rapport de ses cras de ABDOUL Salam Ally dans le moi de Mai 2025" },
  { emoji: '🎶', query: "Donne moi la liste des employés qui sont activé avec leurs noms avec le nombre de leurs cras dans le moi du Mai 2025" },
  { emoji: '🕵️‍♂️', query: "Combien des absences avons nous pour le moi de Mai 2025 pour chaque employé et donner aussi leur noms" },
];


export default function SampleQueries({ onQueryClick }: SampleQueriesProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-blue-600" />
        <h3 className="text-sm font-medium text-blue-900">Try these fun queries!</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {sampleQueries.map(({ emoji, query }) => (
          <button
            key={query}
            onClick={() => onQueryClick(query)}
            className="flex items-center gap-2 px-3 py-2 bg-white rounded-full shadow-sm border border-blue-100 text-sm text-gray-700 hover:bg-blue-50 hover:border-blue-200 transition-colors"
          >
            <span>{emoji}</span>
            <span>{query}</span>
          </button>
        ))}
      </div>
    </div>
  );
}