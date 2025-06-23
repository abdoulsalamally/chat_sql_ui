import React, { useState } from 'react';
import { X, Database, CheckCircle2, XCircle, Loader2, Bot, Settings as SettingsIcon, Sparkles, Brain } from 'lucide-react';
import { Settings } from '../types';
import { useTranslation } from 'react-i18next';
import { API_ROUTE } from '../../config';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: Settings) => void;
  initialSettings?: Settings;
}

const DEFAULT_DB_URI = 'postgresql://llm:npg_QfUFnM9sxZD4@ep-small-mouse-a8r88ibd-pooler.eastus2.azure.neon.tech/agent_sql?sslmode=require';
const DEFAULT_DB_NAME = 'Chinook Database';
const MASKED_DB_URI = '********************';

interface MySQLSettings {
  dialect: string;
  username: string;
  password: string;
  host: string;
  port: number;
  database: string;
}

const getStoredSettings = () => {
  try {
    const stored = localStorage.getItem('DbSettings');
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  } catch (error) {
    console.error('Error reading settings from localStorage:', error);
    return null;
  }
};

export default function SettingsModal({ isOpen, onClose, onSave, initialSettings }: SettingsModalProps) {
  const { t } = useTranslation();
  const storedSettings = getStoredSettings();
  const [dbName, setDbName] = useState(storedSettings?.dbName || initialSettings?.dbName || '');
  const [dbUri, setDbUri] = useState(storedSettings?.dbUri || initialSettings?.dbUri || '');
  const [aiModel, setAiModel] = useState<'openai' | 'claude'>(
    storedSettings?.aiModel || initialSettings?.aiModel || 'openai'
  );
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'none' | 'success' | 'error'>('none');
  const [errorMessage, setErrorMessage] = useState('');
  const [useDefaultDb, setUseDefaultDb] = useState(
    storedSettings?.dbUri === DEFAULT_DB_URI || false
  );
  const [activeTab, setActiveTab] = useState<'database' | 'ai'>('database');
  const [dbType, setDbType] = useState<'postgresql' | 'mysql'>(
    typeof storedSettings?.dbUri === 'object' ? 'mysql' : 'postgresql'
  );
  const [mysqlSettings, setMysqlSettings] = useState<MySQLSettings>({
    dialect: 'mysql',
    username: typeof storedSettings?.dbUri === 'object' ? storedSettings.dbUri.username : '',
    password: typeof storedSettings?.dbUri === 'object' ? storedSettings.dbUri.password : '',
    host: typeof storedSettings?.dbUri === 'object' ? storedSettings.dbUri.host : '',
    port: typeof storedSettings?.dbUri === 'object' ? storedSettings.dbUri.port : 3306,
    database: typeof storedSettings?.dbUri === 'object' ? storedSettings.dbUri.database : ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (useDefaultDb || connectionStatus === 'success') {
      const settings = useDefaultDb ? {
        dbName: DEFAULT_DB_NAME,
        dbUri: DEFAULT_DB_URI,
        aiModel,
      } : {
        dbName: mysqlSettings.database,
        dbUri: {
          dialect: 'mysql',
          username: mysqlSettings.username,
          password: mysqlSettings.password,
          host: mysqlSettings.host,
          port: mysqlSettings.port,
          database: mysqlSettings.database
        },
        aiModel,
      };
      
      // Save to localStorage
      localStorage.setItem('DbSettings', JSON.stringify(settings));
      onSave(settings);
      onClose();
    }
  };

  const handleUseDefaultDb = (checked: boolean) => {
    setUseDefaultDb(checked);
    if (checked) {
      setDbName(DEFAULT_DB_NAME);
      setDbUri(DEFAULT_DB_URI);
      setConnectionStatus('success');
      setErrorMessage('');
    } else {
      setDbName('');
      setDbUri('');
      setConnectionStatus('none');
    }
  };

  const testConnection = async () => {
    setIsTestingConnection(true);
    setConnectionStatus('none');
    setErrorMessage('');

    try {
      const baseUrl = `${API_ROUTE}api`;
      const endpoint = useDefaultDb ? '/testConnection' : '/testConnection_mysql';
      const payload = useDefaultDb
        ? { uri: DEFAULT_DB_URI }
        : {
            uri: {
              username: mysqlSettings.username,
              password: mysqlSettings.password,
              host: mysqlSettings.host,
              port: mysqlSettings.port,
              database: mysqlSettings.database
            }
          };

      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.connection) {
        setConnectionStatus('success');
      } else {
        setConnectionStatus('error');
        setErrorMessage(result.error || 'Failed to connect to database');
      }
    } catch (error) {
      setConnectionStatus('error');
      setErrorMessage('Network error: Could not test connection');
    } finally {
      setIsTestingConnection(false);
    }
  };

  const renderDatabaseForm = () => (
    <div className="space-y-4">
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          id="useDefaultDb"
          checked={useDefaultDb}
          onChange={(e) => handleUseDefaultDb(e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-400 border-gray-300 dark:border-gray-600 rounded"
        />
        <label htmlFor="useDefaultDb" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">
          {t('settings.database.defaultDb.label')}
        </label>
      </div>

      {useDefaultDb ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('settings.database.defaultDb.name')}
            </label>
            <input
              type="text"
              value={DEFAULT_DB_NAME}
              disabled
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm 
                bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Connection URI
            </label>
            <input
              type="text"
              value={MASKED_DB_URI}
              disabled
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm 
                bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('settings.database.mysql.label')}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  placeholder={t('settings.database.mysql.username')}
                  value={mysqlSettings.username}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, username: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder={t('settings.database.mysql.password')}
                  value={mysqlSettings.password}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, password: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder={t('settings.database.mysql.host')}
                  value={mysqlSettings.host}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, host: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="number"
                  placeholder={t('settings.database.mysql.port')}
                  value={mysqlSettings.port}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, port: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              <div className="col-span-2">
                <input
                  type="text"
                  placeholder={t('settings.database.mysql.database')}
                  value={mysqlSettings.database}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, database: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={testConnection}
          disabled={isTestingConnection}
          className="px-4 py-2 text-sm font-medium text-white 
            bg-blue-600 dark:bg-blue-700 rounded-md 
            hover:bg-blue-700 dark:hover:bg-blue-600 
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-200"
        >
          {isTestingConnection 
            ? t('settings.database.connection.testing')
            : t('settings.database.connection.test')}
        </button>
      </div>

      {connectionStatus === 'error' && (
        <div className="mt-1 text-sm text-red-600 dark:text-red-400">
          {t('settings.database.connection.error', { message: errorMessage })}
        </div>
      )}
      {connectionStatus === 'success' && (
        <div className="mt-1 text-sm text-green-600 dark:text-green-400">
          {t('settings.database.connection.success')}
        </div>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t('settings.title')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form content */}
        <form onSubmit={handleSubmit} className="p-4">
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="useDefaultDb"
              checked={useDefaultDb}
              onChange={(e) => handleUseDefaultDb(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-400 border-gray-300 dark:border-gray-600 rounded"
            />
            <label htmlFor="useDefaultDb" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">
              {t('settings.database.defaultDb.label')}
            </label>
          </div>

          {useDefaultDb ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('settings.database.defaultDb.name')}
                </label>
                <input
                  type="text"
                  value={DEFAULT_DB_NAME}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm 
                    bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Connection URI
                </label>
                <input
                  type="text"
                  value={MASKED_DB_URI}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm 
                    bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('settings.database.mysql.label')}
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder={t('settings.database.mysql.username')}
                      value={mysqlSettings.username}
                      onChange={(e) => setMysqlSettings({...mysqlSettings, username: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                        bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                        placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      placeholder={t('settings.database.mysql.password')}
                      value={mysqlSettings.password}
                      onChange={(e) => setMysqlSettings({...mysqlSettings, password: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                        bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                        placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder={t('settings.database.mysql.host')}
                      value={mysqlSettings.host}
                      onChange={(e) => setMysqlSettings({...mysqlSettings, host: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                        bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                        placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder={t('settings.database.mysql.port')}
                      value={mysqlSettings.port}
                      onChange={(e) => setMysqlSettings({...mysqlSettings, port: parseInt(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                        bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                        placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder={t('settings.database.mysql.database')}
                      value={mysqlSettings.database}
                      onChange={(e) => setMysqlSettings({...mysqlSettings, database: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                        bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                        placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Test Connection Button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={testConnection}
              disabled={isTestingConnection}
              className="px-4 py-2 mt-4 text-sm font-medium text-white 
                bg-blue-600 dark:bg-blue-700 rounded-md 
                hover:bg-blue-700 dark:hover:bg-blue-600 
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors duration-200"
            >
              {isTestingConnection 
                ? t('settings.database.connection.testing')
                : t('settings.database.connection.test')}
            </button>
          </div>

          {/* Connection Status Messages */}
          {connectionStatus === 'error' && (
            <div className="mt-1 text-sm text-red-600 dark:text-red-400">
              {t('settings.database.connection.error', { message: errorMessage })}
            </div>
          )}
          {connectionStatus === 'success' && (
            <div className="mt-1 text-sm text-green-600 dark:text-green-400">
              {t('settings.database.connection.success')}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 
                bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 
                rounded-md hover:bg-gray-50 dark:hover:bg-gray-600
                transition-colors duration-200"
            >
              {t('settings.actions.cancel')}
            </button>
            <button
              type="submit"
              disabled={!useDefaultDb && connectionStatus !== 'success'}
              className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors duration-200
                ${useDefaultDb || connectionStatus === 'success'
                  ? 'bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600'
                  : 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                }`}
            >
              {t('settings.actions.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}