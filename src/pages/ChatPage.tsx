import React, { useState, useRef, useEffect } from 'react';
import { Message, QueryRequest, Settings } from '../types';
import ChatMessage from '../components/ChatMessage';
import { Send } from 'lucide-react';
import LoadingMessage from '../components/LoadingMessage';
import DBSettingsModal from '../components/DBSettingsModal';
import SampleQueries from '../components/SampleQueries';
import { Navbar } from '../components';
import DatabaseSidebar from '../components/DatabaseSidebar';

function ChatPage() {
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
      
      try {
        const response = await fetch('http://localhost:5000/api/getSuggestions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            uri: dbSettings.dbUri
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch suggestions');
        }

        const data = await response.json();
        setSampleQueries(data.suggestions || []);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSampleQueries([]);
      }
    };

    fetchSuggestions();
  }, [dbSettings.dbUri]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setShowSampleQueries(false);

    if (!dbSettings.dbUri) {
      setIsSettingsOpen(true);
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Please configure your database settings before running queries.',
        timestamp: new Date(),
        result: {
          data: [],
          info: {
            error: 'Database not configured',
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
      const getResultsApiUrl = 'http://localhost:5000/api/getResult';
      const payload: QueryRequest = {
        query: input,
        uri: dbSettings.dbUri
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
        content: 'Here are the results of your query:',
        timestamp: new Date(),
        result: result,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, there was an error executing your query.',
        timestamp: new Date(),
        result: {
          data: [],
          info: {
            error: error instanceof Error ? error.message : 'Unknown error',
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


  return (
    <div className="flex flex-col h-screen bg-white">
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
        <div className="flex flex-col flex-1">
          <main className="flex-1 overflow-y-auto p-4">
            <div className="max-w-4xl mx-auto mt-40">
              {!dbSettings.dbUri ? (
                <div className="text-center text-gray-500 mt-8">
                  Please configure your database settings first
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  Start by entering a database query or question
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

          <footer className="border-t border-gray-200 bg-white">
            <div className="max-w-4xl mx-auto p-4">
              {dbSettings.dbUri && messages.length === 0 && showSampleQueries && (
                <SampleQueries 
                  queries={sampleQueries} 
                  onQueryClick={handleSampleQueryClick} 
                />
              )}
              <form onSubmit={handleSubmit} className="flex gap-4">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={dbSettings.dbUri ? "Enter your query or question..." : "Configure database settings first"}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {isLoading ? 'Running...' : 'Send'}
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