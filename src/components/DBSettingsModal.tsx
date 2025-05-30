import React, { useState } from 'react';
import { X, Database, CheckCircle2, XCircle, Loader2, Bot, Settings as SettingsIcon, Sparkles, Brain } from 'lucide-react';
import { Settings } from '../types';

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
      const baseUrl = 'http://localhost:5000/api';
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
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="useDefaultDb" className="ml-2 block text-sm text-gray-900">
          Use Default PostgreSQL Database
        </label>
      </div>

      {useDefaultDb ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Database Name
            </label>
            <input
              type="text"
              value={DEFAULT_DB_NAME}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Connection URI
            </label>
            <input
              type="text"
              value={MASKED_DB_URI}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MySQL Connection Details
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Username"
                  value={mysqlSettings.username}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, username: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={mysqlSettings.password}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, password: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Host"
                  value={mysqlSettings.host}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, host: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Port"
                  value={mysqlSettings.port}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, port: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="col-span-2">
                <input
                  type="text"
                  placeholder="Database Name"
                  value={mysqlSettings.database}
                  onChange={(e) => setMysqlSettings({...mysqlSettings, database: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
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
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isTestingConnection ? 'Testing...' : 'Test Connection'}
        </button>
      </div>

      {connectionStatus === 'error' && (
        <div className="mt-1 text-sm text-red-600">
          {errorMessage}
        </div>
      )}
      {connectionStatus === 'success' && (
        <div className="mt-1 text-sm text-green-600">
          Connection successful!
        </div>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="border-b border-gray-200">
          <nav className="flex -mb-px" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('database')}
              className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === 'database'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Database className="w-4 h-4" />
                Database
              </div>
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === 'ai'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Bot className="w-4 h-4" />
                AI Model
              </div>
            </button>
          </nav>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          {activeTab === 'database' && renderDatabaseForm()}

          {activeTab === 'ai' && (
            <div className="space-y-4">
              <div>
                <label htmlFor="aiModel" className="block text-sm font-medium text-gray-700 mb-1">
                  AI Model
                </label>
                <div className="relative">
                  <select
                    id="aiModel"
                    value={aiModel}
                    onChange={(e) => setAiModel(e.target.value as 'openai' | 'claude')}
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
                  >
                    <option value="openai">Gemini (Default)</option>
                    <option value="claude">Claude</option>
                  </select>
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {aiModel === 'openai' ? (
                      <Sparkles className="w-4 h-4 text-green-600" />
                    ) : (
                      <Brain className="w-4 h-4 text-purple-600" />
                    )}
                  </div>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Select the AI model that will process your database queries
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!useDefaultDb && connectionStatus !== 'success'}
              className={`px-4 py-2 text-sm font-medium text-white border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${useDefaultDb || connectionStatus === 'success'
                ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
                : 'bg-gray-400 cursor-not-allowed'
                }`}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}