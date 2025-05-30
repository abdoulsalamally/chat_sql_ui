import { Sparkles } from 'lucide-react';

interface SampleQueriesProps {
  queries: string[];
  onQueryClick: (query: string) => void;
}

const sampleQueries = [
  { emoji: '🔥', query: "Donne moi le rapport de ses cras de ABDOUL Salam Ally dans le moi de Mai 2025" },
  { emoji: '🎶', query: "Donne moi la liste des employés qui sont activé avec leurs noms avec le nombre de leurs cras dans le moi du Mai 2025" },
  { emoji: '🕵️‍♂️', query: "Combien des absences avons nous pour le moi de Mai 2025 pour chaque employé et donner aussi leur noms" },
];


export default function SampleQueries({ queries, onQueryClick }: SampleQueriesProps) {
  if (queries.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-900 mb-3">
        Sample queries to get started:
      </h3>
      <div className="flex flex-wrap gap-2">
        {queries.map((query, index) => (
          <button
            key={index}
            onClick={() => onQueryClick(query)}
            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors duration-200"
          >
            {query}
          </button>
        ))}
      </div>
    </div>
  );
}