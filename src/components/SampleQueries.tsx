import { useTranslation } from 'react-i18next';
import { Sparkles, AlertCircle, Loader } from 'lucide-react';

interface SampleQueriesProps {
  queries: string[];
  onQueryClick: (query: string) => void;
  isLoading?: boolean;
  error?: string;
}

export default function SampleQueries({ 
  queries, 
  onQueryClick, 
  isLoading = false,
  error 
}: SampleQueriesProps) {
  const { t } = useTranslation();

  if (error) {
    return (
      <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">
            {t('sampleQueries.error', { message: error })}
          </span>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
          <Loader className="w-4 h-4 animate-spin" />
          <span className="text-sm">{t('sampleQueries.loading')}</span>
        </div>
      </div>
    );
  }

  if (queries.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        {t('sampleQueries.title')}
      </h3>
      <div className="flex flex-wrap gap-2">
        {queries.map((query, index) => (
          <button
            key={index}
            onClick={() => onQueryClick(query)}
            className="text-sm bg-gray-100 dark:bg-gray-800 
              hover:bg-gray-200 dark:hover:bg-gray-700 
              text-gray-700 dark:text-gray-300 
              px-3 py-1.5 rounded-full 
              transition-colors duration-200"
          >
            {query}
          </button>
        ))}
      </div>
    </div>
  );
}