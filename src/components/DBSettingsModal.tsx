import React, { useState } from 'react';
import { X, Settings as SettingsIcon, CheckCircle2, XCircle, Loader2, Database } from 'lucide-react';
import { Settings } from '../types';
import { API_ROUTE } from '../../config';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: Settings) => void;
  initialSettings?: Settings;
}

export default function SettingsModal({ isOpen, onClose, onSave }: SettingsModalProps) {
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'none' | 'success' | 'error'>('none');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const testConnection = async () => {
    setIsTestingConnection(true);
    setConnectionStatus('none');
    setErrorMessage('');

    try {
      const response = await fetch(`${API_ROUTE}api/testConnection`);
      const result = await response.json();

      if (!response.ok || !result.connection) {
        throw new Error(result.error || 'The backend could not connect to its configured database.');
      }

      setConnectionStatus('success');
    } catch (error) {
      setConnectionStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unable to test the database connection.');
    } finally {
      setIsTestingConnection(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (connectionStatus !== 'success') return;

    // The database is configured server-side. No credentials or connection URI
    // are stored in the browser or sent from the client.
    onSave({
      dbName: 'Server-configured database',
      dbUri: 'server-configured',
      aiModel: 'openai',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70">
      <div className="mx-4 w-full max-w-md rounded-lg bg-white shadow-xl dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Database connection</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-4">
          <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
            <div className="mb-2 flex items-center gap-2 text-gray-900 dark:text-white">
              <Database className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium">Backend-managed database</span>
            </div>
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
              ChatSQL uses the database configured by the server administrator. Connection
              details are kept on the backend and are never entered or saved in this browser.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={testConnection}
              disabled={isTestingConnection}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isTestingConnection && <Loader2 className="h-4 w-4 animate-spin" />}
              {isTestingConnection ? 'Testing connection…' : 'Test server connection'}
            </button>
            {connectionStatus === 'success' && (
              <span className="inline-flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                <CheckCircle2 className="h-4 w-4" /> Connected
              </span>
            )}
            {connectionStatus === 'error' && (
              <span className="inline-flex items-center gap-1 text-sm text-red-600 dark:text-red-400">
                <XCircle className="h-4 w-4" /> Connection failed
              </span>
            )}
          </div>

          {connectionStatus === 'error' && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={connectionStatus !== 'success'}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm connection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
