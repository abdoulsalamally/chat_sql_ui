import { Routes, Route } from 'react-router-dom';
import { useDarkMode } from './hooks/useDarkMode';
import { ThemeProvider } from './contexts/ThemeContext';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';

function App() {
  useDarkMode();

  return (
    <ThemeProvider>
      {/* Changed to make sure the background color is applied and fills the viewport */}
      <div className="min-h-screen min-w-full bg-white dark:bg-dark-primary transition-colors">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;