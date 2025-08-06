import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { GB } from './flags/GB';
import { FR } from './flags/FR';

import { 
  BotMessageSquare, 
  Database, 
  Settings as SettingsIcon,
  Sun,
  Moon,
  Monitor
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface NavbarProps {
  showSettings?: boolean;
  onSettingsClick?: () => void;
  settingsStatus?: {
    hasDbUri: boolean;
    showTooltip: boolean;
  };
}

export default function Navbar({ showSettings, onSettingsClick, settingsStatus }: NavbarProps) {
  const { theme, setTheme } = useTheme();
    const { t, i18n } = useTranslation();
  
  const getStoredDbName = () => {
    try {
      const stored = localStorage.getItem('DbSettings');
      if (stored) {
        const settings = JSON.parse(stored);
        return settings.dbName || 'Database';
      }
      return 'Database';
    } catch (error) {
      return 'Database';
    }
  };

  
  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('preferred-language', lang);
  };


  const themeButtons = [
    {
      theme: 'system' as const,
      icon: Monitor,
      label: t('navbar.theme.system')
    },
    {
      theme: 'dark' as const,
      icon: Moon,
      label: t('navbar.theme.dark')
    },
    {
      theme: 'light' as const,
      icon: Sun,
      label: t('navbar.theme.light')
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-2 group">
            <BotMessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors" />
            <span className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
              Agentic SQL
            </span>
          </Link>

          {/* Connection badge with improved dark mode */}
          {settingsStatus?.hasDbUri && (
            <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-900/30 
                border border-green-200 dark:border-green-800 rounded-full shadow-sm">
                <div className="w-2 h-2 bg-green-400 dark:bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-green-700 dark:text-green-400 font-medium">
                  {/* Connected to {getStoredDbName()} */}
                  {t('navbar.connection.status', { database: getStoredDbName() })}
                </span>
              </div>
            </div>
          )}

          {showSettings ? (
            <div className="flex items-center gap-4">

  {/* Language Switcher */}
              <div className="flex items-center gap-2 mr-2">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110
                    ${i18n.language === 'en' 
                      ? 'ring-2 ring-blue-500 dark:ring-blue-400' 
                      : 'hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600'
                    }`}
                  title="English"
                >
                  <GB />
                </button>
                <button
                  onClick={() => handleLanguageChange('fr')}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-110
                    ${i18n.language === 'fr' 
                      ? 'ring-2 ring-blue-500 dark:ring-blue-400' 
                      : 'hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600'
                    }`}
                  title="Français"
                >
                  <FR />
                </button>
              </div>


              <div className="flex items-center gap-2">
                {themeButtons.map(({ theme: t, icon: Icon, label }) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`p-2 rounded-lg transition-colors
                      ${theme === t
                        ? 'bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400'
                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    title={label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
              
              {/* <div className="relative">
                <button
                  onClick={onSettingsClick}
                  onMouseEnter={() => !settingsStatus?.hasDbUri}
                  onMouseLeave={() => !settingsStatus?.hasDbUri}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium 
                    rounded-md transition-all duration-200 
                    focus:outline-none focus:ring-2 focus:ring-offset-2 
                    ${
                      settingsStatus?.hasDbUri
                        ? 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 ' +
                          'hover:bg-gray-50 dark:hover:bg-gray-600 focus:ring-blue-500 dark:focus:ring-blue-400'
                        : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-800 ' +
                          'hover:bg-red-100 dark:hover:bg-red-900/50 focus:ring-red-500 dark:focus:ring-red-400'
                    }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  {t('navbar.settings')}
                </button>

                {settingsStatus?.showTooltip && !settingsStatus?.hasDbUri && (
                  <div className="absolute right-0 mt-2 w-64 px-4 py-2 
                    bg-red-50 dark:bg-red-900/30 
                    text-red-700 dark:text-red-400 
                    text-sm rounded-md shadow-lg z-50 
                    border border-red-200 dark:border-red-800">
                    {t('navbar.configure')}
                    <div className="absolute -top-2 right-4 w-4 h-4 
                      bg-red-50 dark:bg-red-900/30 
                      border-t border-l border-red-200 dark:border-red-800 
                      transform rotate-45">
                    </div>
                  </div>
                )}
              </div> */}
            </div>
          ) : (
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" 
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white 
                  font-medium transition-colors">
               {t('navbar.features')}
              </a>
              <a href="#product" 
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white 
                  font-medium transition-colors">
                {t('navbar.product')}
              </a>
              <a href="#contact" 
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white 
                  font-medium transition-colors">
                 {t('navbar.contact')}
              </a>
              <Link
                to="/chat"
                className="bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-lg 
                  hover:bg-blue-700 dark:hover:bg-blue-600 
                  transition-colors shadow-sm hover:shadow-md"
              >
                 {t('navbar.launchApp')}
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}