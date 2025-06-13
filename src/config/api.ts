const API_CONFIG = {
  baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  endpoints: {
    suggestions: '/api/getSuggestions',
    results: '/api/getResult',
    textToSpeech: '/api/text-to-speech',
    tables: '/api/getTables',
  }
};

export const getApiUrl = (endpoint: keyof typeof API_CONFIG.endpoints) => {
  return `${API_CONFIG.baseUrl}${API_CONFIG.endpoints[endpoint]}`;
};

export default API_CONFIG;