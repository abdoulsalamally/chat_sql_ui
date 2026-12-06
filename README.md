# ChatSQL — Frontend

A React-based chat interface for asking questions about a connected SQL database in natural language. ChatSQL presents generated SQL, query explanations, result summaries, and visual representations of returned data.

This repository contains the frontend of ChatSQL. The Express API and database/AI integration are maintained separately in [chat_sql_back](https://github.com/abdoulsalamally/chat_sql_back).

## Features

- Natural-language chat interface for database questions
- English and French interface localization
- AI-generated sample questions based on the connected database schema
- Displays generated SQL, query descriptions, reasoning notes, and natural-language result summaries
- Presents returned data through charts and visualizations
- Download query results as CSV
- Text-to-speech playback for assistant summaries using the backend API
- Light and dark themes
- Database connection status and testing against the backend-configured database

## Technology

- React 18 and TypeScript
- Vite
- Tailwind CSS
- React Router
- i18next / react-i18next
- Chart.js and react-chartjs-2
- React Markdown
- Lucide React

## Application flow

1. The user opens the chat interface and receives suggested questions from the backend.
2. The user submits a question in English or French.
3. The frontend sends the question and selected language to the backend's POST /api/getResult endpoint.
4. The backend generates and validates SQL, executes it against its configured database, and returns the results and supporting information.
5. The frontend displays the response, SQL, metadata, and visualizations. Users can download returned rows as CSV or request audio playback.

## Getting started

### Prerequisites

- Node.js and npm
- The [ChatSQL backend](https://github.com/abdoulsalamally/chat_sql_back) running locally or at a reachable URL

### 1. Clone and install

~~~bash
git clone https://github.com/abdoulsalamally/chat_sql_ui.git
cd chat_sql_ui
npm install
~~~

### 2. Configure the backend URL

Create a local `.env.local` file (or set this variable in your deployment environment):

~~~env
VITE_API_URL=http://localhost:3000
~~~

The value is the backend base URL without a trailing slash. The frontend adds API paths automatically. The browser only tests the backend-managed database connection; it does not collect, store, or transmit database credentials.

### 3. Start the development server

~~~bash
npm run dev
~~~

Vite prints the local development URL in the terminal.

### 4. Build for production

~~~bash
npm run build
npm run preview
~~~

## Available scripts

| Command | Description |
| --- | --- |
| npm run dev | Start the Vite development server |
| npm run build | Build the frontend for production |
| npm run preview | Preview the production build locally |
| npm run lint | Run ESLint |

## Backend API endpoints used

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/getSuggestions | Retrieve suggested questions for the selected language |
| POST | /api/getResult | Submit a natural-language database question |
| POST | /api/testConnection | Test the backend-configured database connection |
| POST | /api/text-to-speech | Generate audio for an assistant response |

## Configuration note

The settings interface includes database connection fields and an AI-model selector. In the current implementation, the main chat request sends only the question and language; the backend obtains its database connection from its own server-side configuration, and the SQL-generation service currently calls Gemini. Do not assume that saving a connection in the frontend settings modal changes the database used by the chat API.

Database credentials and AI-provider keys belong in the backend environment, not in frontend source code.

## Related repository

- [ChatSQL Backend](https://github.com/abdoulsalamally/chat_sql_back)

## License

This project is licensed under the MIT License. See the LICENSE file.
