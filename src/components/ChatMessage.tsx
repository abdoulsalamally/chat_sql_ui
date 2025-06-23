import React from 'react';
import { Message } from '../types';
import { User, Bot, Database, ArrowRight, Lightbulb, Table2, Columns, Copy, Download, Check, BotMessageSquare, Play, Pause } from 'lucide-react';
import DataVisualization from './DataVisualization';
import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown'
import { API_ROUTE } from '../../config';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [audioUrl, setAudioUrl] = React.useState<string | null>(null);
  const [audioElement, setAudioElement] = React.useState<HTMLAudioElement | null>(null);

  console.log('Rendering ChatMessage:', message.id, message.role, message.content);
  

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadData = (data: any[], filename: string) => {
    // Convert data to CSV
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => {
        const cell = row[header]?.toString() || '';
        return cell.includes(',') ? `"${cell}"` : cell;
      }).join(','))
    ].join('\n');

    // Create and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Cleanup function for audio resources
  React.useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
      if (audioElement) {
        audioElement.pause();
        audioElement.src = '';
      }
    };
  }, []);

  const handleTextToSpeech = async () => {
    if (!message?.result?.info?.natural_response) return;
    
    setIsLoading(true);
    try {
      const currentLanguage = localStorage.getItem('i18nextLng') || 'en';

      const response = await fetch(`${API_ROUTE}api/text-to-speech`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: message?.result?.info?.natural_response,
          language:currentLanguage
        }),
      });

      if (!response.ok) {
        throw new Error('Speech synthesis failed');
      }

      const audioBlob = await response.blob();
      const url = URL.createObjectURL(audioBlob);
      const audio = new Audio(url);
      
      audio.onended = () => {
        setAudioUrl(null);
        setAudioElement(null);
        URL.revokeObjectURL(url);
      };

      setAudioUrl(url);
      setAudioElement(audio);
      audio.play().catch(error => {
        console.error('Audio playback failed:', error);
      });

    } catch (error) {
      console.error('Text-to-speech error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAudioToggle = () => {
    if (audioElement && audioUrl) {
      audioElement.pause();
      audioElement.src = '';
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
      setAudioElement(null);
    } else {
      handleTextToSpeech();
    }
  };

  return (
    <div className={`flex gap-4 p-4 overflow-y-auto
      scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 
      scrollbar-track-gray-100 dark:scrollbar-track-gray-800/50
      hover:scrollbar-thumb-gray-400 dark:hover:scrollbar-thumb-gray-500
      ${message.role === 'assistant' ? 'bg-gray-50 dark:bg-gray-800/50' : ''}`}>
      <div className="flex-shrink-0">
        {message.role === 'user' ? (
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="flex justify-between gap-2 mb-2">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            {t(`chat.message.roles.${message.role}`)} • {new Date(message.timestamp).toLocaleTimeString()}
          </div>

          {message.role === "assistant" && message?.result?.info?.natural_response && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleAudioToggle}
                disabled={isLoading}
                className="border border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 
                  px-4 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 
                  disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {audioUrl ? (
                  <>
                    <Pause className="w-4 h-4" />
                    {t('chat.message.audio.stop')}
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    {isLoading ? t('chat.message.audio.loading') : t('chat.message.audio.listen')}
                  </>
                )}
              </button>
              {audioUrl && (
                <div className="flex items-center gap-1">
                  <div className="w-1 h-4 bg-blue-500 dark:bg-blue-400 animate-[pulse_1s_ease-in-out_infinite]"></div>
                  <div className="w-1 h-6 bg-blue-500 dark:bg-blue-400 animate-[pulse_1s_ease-in-out_infinite_0.2s]"></div>
                  <div className="w-1 h-8 bg-blue-500 dark:bg-blue-400 animate-[pulse_1s_ease-in-out_infinite_0.4s]"></div>
                  <div className="w-1 h-6 bg-blue-500 dark:bg-blue-400 animate-[pulse_1s_ease-in-out_infinite_0.6s]"></div>
                  <div className="w-1 h-4 bg-blue-500 dark:bg-blue-400 animate-[pulse_1s_ease-in-out_infinite_0.8s]"></div>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="text-gray-900 dark:text-gray-100">{message.content}</div>
        
        {message.result && (
          <div className="mt-4 space-y-4">
            {message.result.info.error ? (
              <div className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded">
                {t('chat.message.query.error', { message: message.result.info.error })}
              </div>
            ) : (
              <>
                {/* Natural Reply Section */}
                {message.result.info.reasoning && (
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                    <div className="space-y-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                        <div className="flex items-start gap-2">
                          <BotMessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5"/>
                          <div className="flex-1">
                            <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                              {t('chat.message.query.naturalReply')}
                            </h3>
                            {/* <p className="text-blue-800 dark:text-blue-200 whitespace-pre-line">
                              {message?.result?.info?.natural_response}
                            </p> */}
                            <ReactMarkdown components={{
                              p: ({children}) => <p className="text-base/8 text-blue-800 dark:text-blue-200">{children}</p>,
                              ul: ({children}) => <ul className="text-blue-800 dark:text-blue-200">{children}</ul>,
                              li: ({children}) => <li className="text-blue-800 dark:text-blue-200">{children}</li>
                            }}>
                              {message?.result?.info?.natural_response || ''}
                            </ReactMarkdown>
                          </div>
                        </div>
                      </div>

                      {/* Query Steps */}
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                          <ArrowRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          {t('chat.message.query.querySteps')}
                        </h3>
                        <ol className="list-decimal list-inside space-y-1 text-gray-700 dark:text-gray-300">
                          {message.result.info.reasoning.steps.map((step, index) => (
                            <li key={index} className="text-sm">{step}</li>
                          ))}
                        </ol>
                      </div>

                      {/* Optimization Notes */}
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          {t('chat.message.query.optimizationNotes')}
                        </h3>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                          {message.result.info.reasoning.optimization_notes.map((note, index) => (
                            <li key={index} className="text-sm">{note}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {message.result.info.desc && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                      <div className="flex-1">
                        <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-1">Query Description</h3>
                        <p className="text-blue-800 dark:text-blue-200">{message.result.info.desc}</p>
                      </div>
                    </div>
                  </div>
                )}

                 {message.result.info.query && (
                  <div className="bg-gray-900 dark:bg-gray-950 p-4 rounded-lg overflow-x-auto
  scrollbar-thin scrollbar-thumb-gray-600 dark:scrollbar-thumb-gray-500 
  scrollbar-track-gray-800 dark:scrollbar-track-gray-900
  hover:scrollbar-thumb-gray-500 dark:hover:scrollbar-thumb-gray-400">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <span className="text-gray-400 dark:text-gray-500 text-sm font-medium">SQL Query</span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(message.result?.info.query!)}
                        className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-400 dark:text-gray-500 
                          hover:text-white dark:hover:text-gray-300 bg-gray-800 dark:bg-gray-900 rounded transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy SQL
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-green-400 dark:text-green-300 font-mono text-sm whitespace-pre-wrap">
                      {message.result.info.query}
                    </pre>
                  </div>
                )}

                {(message.result.info.tables_used || message.result.info.columns_used) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {message.result.info.tables_used && (
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                          <Table2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          Tables Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {message.result.info.tables_used.map((table) => (
                            <span key={table} className="px-2 py-1 bg-gray-200 dark:bg-gray-700 
                              text-gray-700 dark:text-gray-300 rounded text-sm">
                              {table}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {message.result.info.columns_used && (
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                          <Columns className="w-4 h-4 text-gray-600" />
                          Columns Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {message.result.info.columns_used.map((column) => (
                            <span key={column} className="px-2 py-1 bg-gray-200 dark:bg-gray-700 
                              text-gray-700 dark:text-gray-300 rounded text-sm">
                              {column}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {message.result.data.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() => downloadData(message.result?.data || [], 'query_results')}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium 
                          text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 
                          border border-gray-300 dark:border-gray-600 rounded-md 
                          hover:bg-gray-50 dark:hover:bg-gray-700 
                          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 
                          dark:focus:ring-offset-gray-800"
                      >
                        <Download className="w-4 h-4" />
                        {t('chat.message.query.download')}
                      </button>
                    </div>
                    <DataVisualization data={message.result.data} />
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}