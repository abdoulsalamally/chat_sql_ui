import React, { useState, useEffect } from 'react';
import { Database, ChevronDown, ChevronRight, Table2 } from 'lucide-react';

interface DatabaseSidebarProps {
  dbUri: string | {
    dialect: string;
    username: string;
    password: string;
    host: string;
    port: number;
    database: string;
  };
}

export default function DatabaseSidebar({ dbUri }: DatabaseSidebarProps) {
  const [tables, setTables] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const fetchTables = async () => {
      try {
        // Format the request body based on URI type
        const requestBody = typeof dbUri === 'string' 
          ? { uri: dbUri }
          : {
              uri: {
                ...dbUri,
                // Ensure all required MySQL connection parameters are present
                dialect: 'mysql',
                username: dbUri.username || '',
                password: dbUri.password || '',
                host: dbUri.host || 'localhost',
                port: dbUri.port || 3306,
                database: dbUri.database || ''
              }
            };

        const response = await fetch('http://localhost:5000/api/getTables', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch tables');
        }
        
        const data = await response.json();
        setTables(data.tables || []);
      } catch (error) {
        console.error('Error fetching tables:', error);
        setTables([]); // Reset tables on error
      } finally {
        setIsLoading(false);
      }
    };

    if (dbUri) {
      setIsLoading(true);
      fetchTables();
    }
  }, [dbUri]);

  console.log("Tables fetched:", tables);
  

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto">
      {/* Title section remains the same */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4">
        <h2 className="text-white font-medium text-lg">Database Explorer</h2>
        <p className="text-blue-100 text-sm mt-1">
          {typeof dbUri === 'string' ? 'PostgreSQL' : 'MySQL'} Connection
        </p>
      </div>

      <div className="p-4">
        <div 
          className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2 rounded-lg"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-700">
              DB Tables
              <span className="ml-2 text-sm text-gray-500">
                ({isLoading ? '...' : tables.length})
              </span>
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </div>

        {isExpanded && (
          <div className="mt-2 space-y-1">
            {isLoading ? (
              <div className="flex items-center gap-2 p-2 text-sm text-gray-500">
                <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full" />
                Loading tables...
              </div>
            ) : tables.length === 0 ? (
              <div className="p-2 text-sm text-gray-500">No tables found</div>
            ) : (
              tables.map((table) => (
                <div
                  key={table}
                  className="flex items-center gap-2 p-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer group"
                >
                  <Table2 className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                  {table}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}