import { Bot } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LoadingMessage() {
  const { t } = useTranslation();

  return (
    <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
          <Bot className="w-5 h-5 text-green-600 dark:text-green-400" />
        </div>
      </div>
      <div className="flex-1">
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          {t('loading.status')}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-gray-600 dark:text-gray-300">
            {t('loading.message')}
          </span>
        </div>
      </div>
    </div>
  );
}