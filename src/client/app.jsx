import React, { useState, useEffect } from 'react';
import JoinCreateSession from './components/JoinCreateSession.jsx';
import SessionView from './components/SessionView.jsx';
import './app.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('join');
  const [sessionId, setSessionId] = useState(null);
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    // Handle hash routing
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1); // Remove #
      if (hash.startsWith('/session/')) {
        const id = hash.split('/')[2];
        setSessionId(id);
        setCurrentPage('session');
      } else {
        setCurrentPage('join');
        setSessionId(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToSession = (id, data) => {
    setSessionId(id);
    setSessionData(data);
    window.location.hash = `/session/${id}`;
  };

  const navigateHome = () => {
    window.location.hash = '';
  };

  return (
    <div className="poker-app">
      {currentPage === 'join' ? (
        <JoinCreateSession onNavigateToSession={navigateToSession} />
      ) : (
        <SessionView 
          sessionId={sessionId} 
          initialSessionData={sessionData}
          onNavigateHome={navigateHome}
        />
      )}
    </div>
  );
}