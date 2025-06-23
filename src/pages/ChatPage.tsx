import React, { useState, useRef, useEffect } from 'react';
import { Message, QueryRequest, Settings } from '../types';
import ChatMessage from '../components/ChatMessage';
import { Send, Sparkles } from 'lucide-react';
import LoadingMessage from '../components/LoadingMessage';
import DBSettingsModal from '../components/DBSettingsModal';
import SampleQueries from '../components/SampleQueries';
import { Navbar } from '../components';
import DatabaseSidebar from '../components/DatabaseSidebar';
import { useTranslation } from 'react-i18next';
import { API_ROUTE } from '../../config';

function ChatPage() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [dbSettings, setDbSettings] = useState<Settings>(() => {
    try {
      const savedSettings = localStorage.getItem('DbSettings'); // Note: Changed from 'dbSettings' to 'DbSettings'
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        return {
          dbName: parsed.dbName || '',
          dbUri: parsed.dbUri || '',
          aiModel: parsed.aiModel || 'openai'
        };
      }
      return { dbName: '', dbUri: '', aiModel: 'openai' };
    } catch (error) {
      console.error('Error loading settings:', error);
      return { dbName: '', dbUri: '', aiModel: 'openai' };
    }
  });
  const [showTooltip, setShowTooltip] = useState(false);
  const [showSampleQueries, setShowSampleQueries] = useState(true);
  const [sampleQueries, setSampleQueries] = useState<string[]>([]);
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState(false);
  const [suggestionsError, setSuggestionsError] = useState<string | undefined>();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!dbSettings.dbUri) return;
      
      setIsSuggestionsLoading(true);
      setSuggestionsError(undefined);
      
      try {
            // Get current language from i18n
         const currentLanguage = localStorage.getItem('i18nextLng') || 'en';

        const response = await fetch(`${API_ROUTE}api/getSuggestions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            uri: dbSettings.dbUri,
            language: currentLanguage
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch suggestions');
        }

        const data = await response.json();
        setSampleQueries(data.suggestions || []);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestionsError(error instanceof Error ? error.message : 'Unknown error');
        setSampleQueries([]);
      } finally {
        setIsSuggestionsLoading(false);
      }
    };

    fetchSuggestions();
  }, [dbSettings.dbUri]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setShowSampleQueries(false);

    // Get current language from i18n
    const currentLanguage = localStorage.getItem('i18nextLng') || 'en';

    if (!dbSettings.dbUri) {
      setIsSettingsOpen(true);
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: t('chat.messages.errorDb'),
        timestamp: new Date(),
        result: {
          data: [],
          info: {
            error: t('chat.errors.dbNotConfigured'),
            columns: []
          }
        },
      };
      setMessages((prev) => [...prev, errorMessage]);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const getResultsApiUrl = `${API_ROUTE}api/getResult`;
      const payload: QueryRequest = {
        query: input,
        uri: dbSettings.dbUri,
        language: currentLanguage // Add language to payload
      };

      const response = await fetch(getResultsApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.status !== 200) {
        throw new Error("Something went wrong. Please try again later.");
      }

      const result = await response.json();

      console.log("Response from BE: ", result)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: t('chat.messages.welcomeResponse'),
        timestamp: new Date(),
        result: result,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: t('chat.messages.errorGeneric'),
        timestamp: new Date(),
        result: {
          data: [],
          info: {
            error: error instanceof Error ? error.message : t('chat.errors.unknown'),
            columns: []
          }
        },
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSettings = (settings: Settings) => {
    setDbSettings(settings);
    setIsSettingsOpen(false);
    setShowTooltip(false);
  };

  const handleSampleQueryClick = (query: string) => {
    setInput(query);
    setShowSampleQueries(false);
  };

  // Modify the refreshSuggestions function
  const refreshSuggestions = async () => {
    if (!dbSettings.dbUri) return;
    
    // If queries are already shown, just hide them
    // if (showSampleQueries) {
    //   setShowSampleQueries(false);
    //   return;
    // }

    // Start loading
    setIsSuggestionsLoading(true);
    setSuggestionsError(undefined);
    
    try {
      const currentLanguage = localStorage.getItem('i18nextLng') || 'en';
      const response = await fetch(`${API_ROUTE}api/getSuggestions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uri: dbSettings.dbUri,
          language: currentLanguage
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }

      const data = await response.json();
      setSampleQueries(data.suggestions || []);
      // Show queries after successful fetch
      setShowSampleQueries(true);
    }  catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestionsError(error instanceof Error ? error.message : 'Unknown error');
        setSampleQueries([]);
      } finally {
        setIsSuggestionsLoading(false);
      }
  };

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-800">
      <Navbar
        showSettings
        onSettingsClick={() => setIsSettingsOpen(true)}
        settingsStatus={{
          hasDbUri: !!dbSettings.dbUri,
          showTooltip
        }}
      />

      {/* Main content area including sidebar and chat */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {dbSettings.dbUri && (
          <div className="flex-shrink-0">
            <DatabaseSidebar dbUri={dbSettings.dbUri} />
          </div>
        )}

        {/* Chat area with footer */}
        <div className="flex flex-col flex-1 bg-white dark:bg-gray-800">
          <main className="flex-1 overflow-y-auto p-4
            scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 
            scrollbar-track-gray-100 dark:scrollbar-track-gray-800/50
            hover:scrollbar-thumb-gray-400 dark:hover:scrollbar-thumb-gray-500">
            <div className="max-w-4xl mx-auto mt-40">
              {!dbSettings.dbUri ? (
                <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
                  {t('chat.messages.configureDb')}
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
                  {t('chat.messages.startPrompt')}
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <ChatMessage key={message.id} message={message} />
                  ))}
                  {isLoading && <LoadingMessage />}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>
          </main>

          <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <div className="max-w-4xl mx-auto p-4">
              {dbSettings.dbUri && showSampleQueries && (
                <SampleQueries 
                  queries={sampleQueries} 
                  onQueryClick={handleSampleQueryClick}
                  isLoading={isSuggestionsLoading}
                  error={suggestionsError}
                />
              )}

              <form onSubmit={handleSubmit} className="flex gap-4">
                <div className="flex-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={refreshSuggestions}
                    title={t('chat.buttons.suggestions')}
                    className={`p-2 rounded-lg border transition-all duration-200
                      ${showSampleQueries 
                        ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800' 
                        : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400'
                      }
                      hover:bg-gray-50 dark:hover:bg-gray-700 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400
                      disabled:opacity-50 disabled:cursor-not-allowed`}
                    disabled={isLoading}
                  >
                    <Sparkles className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={dbSettings.dbUri ? t('chat.placeholder.default') : t('chat.placeholder.noDb')}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 
                      bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                      focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400
                      placeholder-gray-500 dark:placeholder-gray-400
                      disabled:opacity-50 disabled:cursor-not-allowed
                      transition-colors duration-200"
                    disabled={isLoading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-lg 
                    hover:bg-blue-700 dark:hover:bg-blue-600 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400
                    focus:ring-offset-2 dark:focus:ring-offset-gray-800
                    disabled:opacity-50 disabled:cursor-not-allowed 
                    transition-all duration-200
                    flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {isLoading ? t('chat.buttons.running') : t('chat.buttons.send')}
                </button>
              </form>
            </div>
          </footer>
        </div>
      </div>

      <DBSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        initialSettings={dbSettings}
      />
    </div>
  );
}

export default ChatPage;